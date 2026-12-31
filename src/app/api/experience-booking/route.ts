import { NextResponse } from "next/server";
import { SOLA_PAYMENT_SITE_URL } from "@/components/casaNizuc/casaNizucNav";
import { readExperienceBooking } from "@/lib/email/experience-booking";
import { getAdminEmail, sendMail } from "@/lib/email/mailer";
import { adminEmail, brandName, emailAttachments, guestEmail, type DetailRow } from "@/lib/email/templates";

export const runtime = "nodejs";

/**
 * An experience booking (Shabbat or GKDE) of the year-round Casa Nizuc: emailed to the Casa Nizuc team (Casanizuc@dcvacations.com, the "blue"
 * inbox, ADMIN_EMAIL_BLUE overrides it). While the guest pays on the client's Sola page, the guest gets no email yet: that is sent by ./paid after the
 * payment (client 2026-12-31), and the team's email says that it is not paid. Without that page the guest gets the confirmation here, and the team
 * reaches out for the payment (client 2026-12-09).
 */
export async function POST(request: Request) {
  const booking = readExperienceBooking(await request.json().catch(() => null));
  if (!booking) return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });

  const { name, firstName, email } = booking;
  const reference = `CN-${Date.now().toString(36).toUpperCase()}`;
  const rows: DetailRow[] = [["Booking reference", reference], ...booking.rows];
  const isPaidOnSite = SOLA_PAYMENT_SITE_URL !== null;

  const brand = "casanizuc";
  const mail = { fromName: brandName(brand), attachments: emailAttachments(brand) };
  try {
    await sendMail({ to: getAdminEmail("blue"), replyTo: email, ...mail, ...adminEmail(isPaidOnSite ? "booking-unpaid" : "booking", name, rows, brand) });
  } catch (error) {
    console.error("[experience-booking] team email failed", error);
    return NextResponse.json({ error: "We could not send your request. Please try again." }, { status: 500 });
  }

  // `emailsAfterPayment` asks the booking page to call ./paid when Sola has approved the payment
  if (isPaidOnSite) return NextResponse.json({ ok: true, reference, emailsAfterPayment: true });

  // The team already has the booking; a failed confirmation must not make the guest submit again.
  try {
    await sendMail({ to: email, ...mail, ...guestEmail("booking", firstName, rows, brand) });
  } catch (error) {
    console.error("[experience-booking] guest email failed", error);
  }

  return NextResponse.json({ ok: true, reference });
}
