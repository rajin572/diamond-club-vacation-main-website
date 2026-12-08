/**
 * Rates, dates and price rules of the Casa Nizuc experience booking, as in the client's reservation demo (2026-12-08).
 * The payment is simulated: records are kept in this browser only and nothing is sent anywhere.
 */

export type Experience = "gkde" | "shabbat";
export type GuestKey = "adults" | "kids" | "babies" | "infants";

export const EXPERIENCES: Record<
  Experience,
  { short: string; name: string; text: string; per: string; rates: Record<GuestKey, number> }
> = {
  gkde: {
    short: "GKDE",
    name: "Gourmet Kosher Dining Experience",
    text: "Daily access to our exceptional kosher dining venues.",
    per: "per day",
    rates: { adults: 200, kids: 100, babies: 35, infants: 0 },
  },
  shabbat: {
    short: "Shabbat",
    name: "Shabbat Experience",
    text: "A complete Friday/Shabbat experience.",
    per: "per package",
    rates: { adults: 250, kids: 125, babies: 35, infants: 0 },
  },
};

export const GUEST_TYPES: { key: GuestKey; label: string; ages: string }[] = [
  { key: "adults", label: "Adults", ages: "Ages 13+" },
  { key: "kids", label: "Children", ages: "Ages 4 to 12" },
  { key: "babies", label: "Young children", ages: "Ages 1 to 3" },
  { key: "infants", label: "Infants", ages: "Under 1 year" },
];

/** One-time Shabbat dinner supplement of a GKDE stay that includes a Friday. */
export const FRIDAY_FEE = { adults: 50, kids: 25 };
/** Added when the experience starts within this many days of booking. */
const LATE_DAYS = 3;
const LATE_RATE = 0.15;

/** Where the hotel confirmation preview is addressed. */
export const HOTEL_EMAIL = "Casanizuc@dcvacations.com";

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
  base: number;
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

export function quote(selection: Selection, today: string): Quote {
  const { pkg, start, end, adults, kids, babies } = selection;
  const { rates } = EXPERIENCES[pkg];
  const units = pkg === "shabbat" ? 1 : Math.max(0, daysBetween(start, end));
  const base = (adults * rates.adults + kids * rates.kids + babies * rates.babies) * units;
  // The end date is exclusive, so a Friday counts only among the dining days themselves.
  const includesFriday = pkg === "gkde" && Array.from({ length: units }, (_, i) => addDays(start, i)).some((day) => toDate(day).getDay() === 5);
  const fridayFee = includesFriday ? adults * FRIDAY_FEE.adults + kids * FRIDAY_FEE.kids : 0;
  const notice = daysBetween(today, start);
  const lateFee = notice >= 0 && notice <= LATE_DAYS ? Math.round((base + fridayFee) * LATE_RATE * 100) / 100 : 0;
  return { units, base, fridayFee, lateFee, total: base + fridayFee + lateFee };
}

export const newReference = () => `DEMO-CN-${String(Date.now()).slice(-8)}`;

const STORAGE_KEY = "casaNizucDemoBookings";

export function loadBookings(): Booking[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? (value as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: Booking[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Private browsing or a full store: the demo still works, it just forgets.
  }
}

export function downloadFile(name: string, data: string, type: string): void {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([data], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
