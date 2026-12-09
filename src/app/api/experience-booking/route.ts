import { NextResponse } from "next/server";
import { z } from "zod";
import { EXPERIENCES, addDays, daysBetween, isoDate, money, niceDate, quote, ratesFromPages } from "@/components/casaNizuc/casaNizucBookingRules";
import { SHOW_SOFT_OPENING_SPECIAL } from "@/components/casaNizuc/casaNizucOffer";
import { CASA_NIZUC_GKDE_PAGE, CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { getAdminEmail, sendMail } from "@/lib/email/mailer";
import { adminEmail, brandName, emailAttachments, guestEmail, type DetailRow } from "@/lib/email/templates";

export const runtime = "nodejs";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const count = z.number().int().min(0).max(30);

const schema = z.object({
  pkg: z.enum(["gkde", "shabbat"]),
  start: date,
  end: date,
  /** The guest's own date when they pressed Submit: the last-minute supplement counts from it, like the total they saw. */
  bookedOn: date,
  adults: count.min(1),
  kids: count,
  babies: count,
  infants: count,
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(60).optional().default(""),
  hotel: z.string().trim().max(100).optional().default(""),
});

const badRequest = () => NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });

/**
 * An experience booking (Shabbat or GKDE) of the year-round Casa Nizuc: emailed to the Casa Nizuc team (Casanizuc@dcvacations.com, the "blue"
 * inbox, ADMIN_EMAIL_BLUE overrides it), with a confirmation to the guest. The team reaches out for the payment (client 2026-12-09).
 * The price is worked out here again from the pages' rates, so the emails never carry a total the guest typed in.
 */
export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return badRequest();

  const { pkg, start, bookedOn, adults, kids, babies, infants, name, email, phone, hotel } = parsed.data;
  const end = pkg === "shabbat" ? addDays(start, 2) : parsed.data.end;

  // The dates have to make sense: a real Friday for Shabbat, an end after the start for GKDE, and a start that is not in the past.
  const today = isoDate(new Date());
  const isFriday = new Date(`${start}T12:00:00`).getDay() === 5;
  if (Number.isNaN(new Date(`${start}T12:00:00`).getTime()) || Number.isNaN(new Date(`${end}T12:00:00`).getTime())) return badRequest();
  if (Math.abs(daysBetween(today, bookedOn)) > 2 || start < bookedOn) return badRequest();
  if (pkg === "shabbat" && !isFriday) return badRequest();
  if (pkg === "gkde" && (end <= start || daysBetween(start, end) > 60)) return badRequest();

  const rates = ratesFromPages(CASA_NIZUC_SHABBAT_PAGE.prices, CASA_NIZUC_GKDE_PAGE.prices);
  const price = quote({ pkg, start, end, adults, kids, babies, infants }, bookedOn, rates, SHOW_SOFT_OPENING_SPECIAL);
  const reference = `CN-${Date.now().toString(36).toUpperCase()}`;

  const rows: DetailRow[] = [
    ["Booking reference", reference],
    ["Experience", EXPERIENCES[pkg].name],
    ["Dates", `${niceDate(start)} to ${niceDate(end)}`],
    ...(pkg === "gkde" ? ([["Dining days", String(price.units)]] as DetailRow[]) : []),
    ["Adults (13+)", String(adults)],
    ["Children (4 to 12)", String(kids)],
    ["Young children (1 to 3)", String(babies)],
    ["Infants (under 1)", `${infants} (complimentary)`],
    ...(price.discount > 0
      ? ([
          ["Price before discount", money(price.base + price.discount)],
          ["Soft opening discount (15%)", `-${money(price.discount)}`],
        ] as DetailRow[])
      : []),
    ...(price.fridayFee > 0 ? ([["Shabbat dinner supplement", money(price.fridayFee)]] as DetailRow[]) : []),
    ...(price.lateFee > 0 ? ([["Last-minute booking supplement (15%)", money(price.lateFee)]] as DetailRow[]) : []),
    ["Total (USD)", money(price.total)],
    ["Guest name", name],
    ["Email", email],
    ...(phone ? ([["Phone", phone]] as DetailRow[]) : []),
    ["Hotel confirmation number", hotel || "Not provided"],
  ];

  const brand = "casanizuc";
  try {
    await sendMail({ to: getAdminEmail("blue"), replyTo: email, fromName: brandName(brand), attachments: emailAttachments(brand), ...adminEmail("booking", name, rows, brand) });
  } catch (error) {
    console.error("[experience-booking] team email failed", error);
    return NextResponse.json({ error: "We could not send your request. Please try again." }, { status: 500 });
  }

  // The team already has the booking; a failed confirmation must not make the guest submit again.
  try {
    await sendMail({ to: email, fromName: brandName(brand), attachments: emailAttachments(brand), ...guestEmail("booking", name.split(/\s+/)[0], rows, brand) });
  } catch (error) {
    console.error("[experience-booking] guest email failed", error);
  }

  return NextResponse.json({ ok: true, reference });
}
