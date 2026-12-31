import { headers } from "next/headers";
import { CASA_NIZUC_CONTACT_DETAILS, CONTACT_DETAILS, GUETTAWAY_CONTACT_DETAILS } from "@/components/contact/ContactDetails";
import { isoDate } from "@/components/casaNizuc/casaNizucBookingRules";
import type { Guest, Selection } from "@/components/casaNizuc/casaNizucBookingRules";
import { GUETTAWAY_PROGRAM_ID, inquireHref } from "@/lib/routes";
import { siteIdFromHostname } from "@/lib/site-hosts";

/**
 * Which member area this is. An account belongs to the site the guest signed up on (cookies do not cross domains):
 *  - "guettaway": guettaways.com, only Guettaway. No Casa Nizuc bookings, Guettaway's own contact.
 *  - "main": dcvacations.com and dcpassovervacations.com, which show the whole site.
 */
export type MemberSite = "main" | "guettaway";

export async function isGuettawayHost(): Promise<boolean> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";
  return siteIdFromHostname(host) === "guettaway";
}

/** The texts of the API, shown as they are. Only "Waiting for payment" waits for the guest. */
export type BookingStatus = "Waiting for payment" | "Payment processing" | "Paid" | "Not confirmed" | "Under review" | "Cancelled";
export type RequestStatus = "Received" | "In progress" | "Closed";

export interface MemberBooking extends Selection, Guest {
  reference: string;
  status: BookingStatus;
  bookedOn: string;
  units: number;
  /** All five amounts are null while the team still has to confirm the price. */
  base: number | null;
  discount: number | null;
  fridayFee: number | null;
  lateFee: number | null;
  total: number | null;
}

export interface MemberRequest {
  code: string;
  title: string;
  /** The website form it came from. */
  form: string;
  sentOn: string;
  status: RequestStatus;
  details: { label: string; value: string }[];
}

export interface Member {
  fullName: string;
  username: string;
  email: string;
  /** A new email that waits until its link is opened. */
  pendingEmail: string | null;
  phone: string;
  site: "diamond-club" | "guettaway";
  memberSince: string;
}

/** The figures of the home page, worked out by the API. */
export interface MemberOverview {
  upcomingBookings: number;
  waitingForPayment: number;
  waitingForPaymentTotal: number;
  openRequests: number;
  requestsInProgress: number;
  answeredRequests: number;
  nextBooking: MemberBooking | null;
  latestRequests: MemberRequest[];
}

export const PRICE_TO_CONFIRM = "Our team will confirm the price with you.";

export const todayIso = () => isoDate(new Date());

/** Passover 2027 begins on the evening of April 21, 2027, as the website says. */
export const PASSOVER_2027_START = "2027-04-21";

export interface MemberContact {
  email: string;
  phone?: { display: string; href: string };
}

/** Bookings are Casa Nizuc's; everything else goes to the site's own team. */
export const CASA_NIZUC_TEAM: MemberContact = { email: CASA_NIZUC_CONTACT_DETAILS.email };

export const siteTeam = (site: MemberSite): MemberContact =>
  site === "guettaway"
    ? { email: GUETTAWAY_CONTACT_DETAILS.email, phone: GUETTAWAY_CONTACT_DETAILS.whatsapp }
    : { email: CONTACT_DETAILS.email, phone: CONTACT_DETAILS.phone };

/** "New request" opens the Inquire form, on guettaways.com already set to Guettaway. */
export const newRequestHref = (site: MemberSite) => (site === "guettaway" ? inquireHref({ destination: GUETTAWAY_PROGRAM_ID }) : "/inquire");
