import { NextResponse } from "next/server";
import { z } from "zod";
import { money } from "@/components/casaNizuc/casaNizucBookingRules";
import { readExperienceBooking } from "@/lib/email/experience-booking";
import { getAdminEmail, sendMail } from "@/lib/email/mailer";
import { adminEmail, brandName, emailAttachments, guestEmail, type DetailRow } from "@/lib/email/templates";

export const runtime = "nodejs";

/** Never add anything of the card here: Sola's answer has more than these two. */
const paymentSchema = z.object({
  reference: z.string().regex(/^CN-[0-9A-Z]{4,16}$/),
  amount: z.number().positive(),
  solaReference: z.string().regex(/^\d{4,20}$/),
});

/**
 * Called by the booking page when the client's Sola page has approved the payment: the confirmation to the guest, and the "PAID" email to the team.
 * The approval comes through the guest's browser and cannot be checked here, so the team's email asks to compare it with the Sola portal. The backend
 * will do this for sure, with Sola's webhook; with a backend (BOOKING_API_ORIGIN) this address is not used.
 */
export async function POST(request: Request) {
  if (process.env.BOOKING_API_ORIGIN) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => null);
  const payment = paymentSchema.safeParse(body);
  const booking = readExperienceBooking(body);
  if (!payment.success || !booking || payment.data.amount !== booking.total) return NextResponse.json({ error: "Please contact us about your payment." }, { status: 400 });

  const { name, firstName, email } = booking;
  const { reference, amount, solaReference } = payment.data;
  const paidOn = new Date().toLocaleString("en-US", { timeZone: "America/Cancun", dateStyle: "long", timeStyle: "short" });
  const rows: DetailRow[] = [
    ["Booking reference", reference],
    ["Payment status", "Payment received"],
    ["Amount paid (USD)", money(amount)],
    ["Payment date", `${paidOn} (Cancún time)`],
    ["Payment reference (Sola)", solaReference],
    ...booking.rows,
  ];

  const brand = "casanizuc";
  const mail = { fromName: brandName(brand), attachments: emailAttachments(brand) };
  const [team, guest] = await Promise.allSettled([
    sendMail({ to: getAdminEmail("blue"), replyTo: email, ...mail, ...adminEmail("booking-paid", name, rows, brand) }),
    sendMail({ to: email, ...mail, ...guestEmail("booking-paid", firstName, rows, brand) }),
  ]);
  if (team.status === "rejected") console.error("[experience-booking/paid] team email failed", team.reason);
  if (guest.status === "rejected") console.error("[experience-booking/paid] guest email failed", guest.reason);
  return NextResponse.json({ ok: guest.status === "fulfilled" });
}
