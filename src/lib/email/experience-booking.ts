import { z } from "zod";
import { EXPERIENCES, addDays, daysBetween, isoDate, money, niceDate, quote, ratesFromPages } from "@/components/casaNizuc/casaNizucBookingRules";
import { SHOW_SOFT_OPENING_SPECIAL } from "@/components/casaNizuc/casaNizucOffer";
import { CASA_NIZUC_GKDE_PAGE, CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import type { DetailRow } from "./templates";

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

/**
 * Checks an experience booking (Shabbat or GKDE) of the website's own booking form and works its price out again from the pages' rates, so the emails
 * never carry a total the guest typed in. Null when something is not valid.
 */
export function readExperienceBooking(body: unknown) {
  const parsed = schema.safeParse(body);
  if (!parsed.success) return null;

  const { pkg, start, bookedOn, adults, kids, babies, infants, name, email, phone, hotel } = parsed.data;
  const end = pkg === "shabbat" ? addDays(start, 2) : parsed.data.end;

  // The dates have to make sense: a real Friday for Shabbat, an end after the start for GKDE, and a start that is not in the past.
  const today = isoDate(new Date());
  const isFriday = new Date(`${start}T12:00:00`).getDay() === 5;
  if (Number.isNaN(new Date(`${start}T12:00:00`).getTime()) || Number.isNaN(new Date(`${end}T12:00:00`).getTime())) return null;
  if (Math.abs(daysBetween(today, bookedOn)) > 2 || start < bookedOn) return null;
  if (pkg === "shabbat" && !isFriday) return null;
  if (pkg === "gkde" && (end <= start || daysBetween(start, end) > 60)) return null;

  const rates = ratesFromPages(CASA_NIZUC_SHABBAT_PAGE.prices, CASA_NIZUC_GKDE_PAGE.prices);
  const price = quote({ pkg, start, end, adults, kids, babies, infants }, bookedOn, rates, SHOW_SOFT_OPENING_SPECIAL);

  const rows: DetailRow[] = [
    ["Experience", EXPERIENCES[pkg].name],
    ["Dates", `${niceDate(start)} to ${niceDate(end)}`],
    ...(pkg === "gkde" ? ([["Dining days", String(price.units)]] as DetailRow[]) : []),
    ["Booking date", niceDate(bookedOn)],
    ["Number of guests", String(adults + kids + babies + infants)],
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

  return { name, firstName: name.split(/\s+/)[0], email, total: price.total, rows };
}
