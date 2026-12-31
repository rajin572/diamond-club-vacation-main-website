/**
 * Dates and price rules of the Casa Nizuc experience booking (the client's reservation design, 2026-12-08).
 * The rates are the ones of the Shabbat and GKDE pages (client 2026-12-09), read from their data by the booking page: the list price
 * (`was`), the soft opening price (`price`) and the discount between them.
 * Used by the booking form and by /api/experience-booking, which works the price out again before it emails the hotel and the guest.
 */

import { TEST_GKDE_ADULT_PRICE } from "./casaNizucOffer";

export type Experience = "gkde" | "shabbat";
export type GuestKey = "adults" | "kids" | "babies" | "infants";

export const EXPERIENCES: Record<Experience, { short: string; name: string; text: string; per: string }> = {
  gkde: {
    short: "GKDE",
    name: "Gourmet Kosher Dining Experience",
    text: "Daily access to our exceptional kosher dining venues.",
    per: "per day",
  },
  shabbat: {
    short: "Shabbat",
    name: "Shabbat Experience",
    text: "A complete Friday/Shabbat experience.",
    per: "per package",
  },
};

/** Infants under 1 year are complimentary, so they have no rate. */
export type PricedGuest = Exclude<GuestKey, "infants">;
/** `price` is what the guest pays, `was` the list price shown struck through (and the same as `price` without an offer). */
export interface Rate {
  price: number;
  was: number;
}
export type Rates = Record<Experience, Record<PricedGuest, Rate>>;

const parsePrice = (text: string) => Number(text.replace(/[^0-9.]/g, ""));

/** The Adults, Children and Infants (1 to 3) price cards of the Shabbat and GKDE pages, in that order. */
export function ratesFromPages(shabbat: { price: string; was?: string }[], gkde: { price: string; was?: string }[]): Rates {
  const toRates = (cards: { price: string; was?: string }[]) => {
    const [adults, kids, babies] = cards.map((card) => ({ price: parsePrice(card.price), was: parsePrice(card.was ?? card.price) }));
    return { adults, kids, babies };
  };
  const rates = { shabbat: toRates(shabbat), gkde: toRates(gkde) };
  // The list price is 15% higher, like the real one
  if (TEST_GKDE_ADULT_PRICE !== null) rates.gkde.adults = { price: TEST_GKDE_ADULT_PRICE, was: TEST_GKDE_ADULT_PRICE * 1.15 };
  return rates;
}

export const GUEST_TYPES: { key: GuestKey; label: string; ages: string }[] = [
  { key: "adults", label: "Adults", ages: "Ages 13+" },
  { key: "kids", label: "Children", ages: "Ages 4 to 12" },
  { key: "babies", label: "Young children", ages: "Ages 1 to 3" },
  { key: "infants", label: "Infants", ages: "Under 1 year" },
];

/** One-time Shabbat dinner supplement of a GKDE stay that includes a Friday. */
export const FRIDAY_FEE = { adults: 50, kids: 25 };
/** Added when the experience starts within this many days of booking. */
const LATE_DAYS = 2; // 48 hours (client 2026-12-09, it was 3 days)
const LATE_RATE = 0.15;

export interface Selection {
  pkg: Experience;
  start: string;
  end: string;
  adults: number;
  kids: number;
  babies: number;
  infants: number;
}

export interface Guest {
  name: string;
  email: string;
  phone: string;
  hotel: string;
}

export interface Quote {
  /** Dining days (GKDE) or 1 package (Shabbat). */
  units: number;
  /** The guests at the price they pay (after the soft opening discount). */
  base: number;
  /** The soft opening discount: list prices minus `base`. 0 when there is no offer. */
  discount: number;
  fridayFee: number;
  lateFee: number;
  total: number;
}

export type Booking = Selection & Guest & Quote & { reference: string };

/* Dates are yyyy-mm-dd strings; noon keeps daylight saving from moving the day. */
const toDate = (value: string) => new Date(`${value}T12:00:00`);

export const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export function addDays(value: string, days: number): string {
  const date = toDate(value);
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

export const daysBetween = (from: string, to: string) => Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000);

export const nextFriday = (today: string) => addDays(today, (5 - toDate(today).getDay() + 7) % 7);

export const niceDate = (value: string) => toDate(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const money = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

export function quote(selection: Selection, today: string, rates: Rates, offer: boolean): Quote {
  const { pkg, start, end, adults, kids, babies } = selection;
  const rate = rates[pkg];
  const units = pkg === "shabbat" ? 1 : Math.max(0, daysBetween(start, end));
  const total = (pick: (rate: Rate) => number) => (adults * pick(rate.adults) + kids * pick(rate.kids) + babies * pick(rate.babies)) * units;
  const base = total((r) => r.price);
  const discount = offer ? Math.round((total((r) => r.was) - base) * 100) / 100 : 0;
  // The end date is exclusive, so a Friday counts only among the dining days themselves.
  const includesFriday = pkg === "gkde" && Array.from({ length: units }, (_, i) => addDays(start, i)).some((day) => toDate(day).getDay() === 5);
  const fridayFee = includesFriday ? adults * FRIDAY_FEE.adults + kids * FRIDAY_FEE.kids : 0;
  const notice = daysBetween(today, start);
  const lateFee = notice >= 0 && notice <= LATE_DAYS ? Math.round((base + fridayFee) * LATE_RATE * 100) / 100 : 0;
  return { units, base, discount, fridayFee, lateFee, total: base + fridayFee + lateFee };
}

