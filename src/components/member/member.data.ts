import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { CONTACT_DETAILS, GUETTAWAY_CONTACT_DETAILS } from "@/components/contact/ContactDetails";
import { SHOW_SOFT_OPENING_SPECIAL } from "@/components/casaNizuc/casaNizucOffer";
import { CASA_NIZUC_CONTACT_DETAILS } from "@/components/contact/ContactDetails";
import { addDays, isoDate, nextFriday, quote, ratesFromPages } from "@/components/casaNizuc/casaNizucBookingRules";
import type { Booking, Experience } from "@/components/casaNizuc/casaNizucBookingRules";
import { CASA_NIZUC_GKDE_PAGE, CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { MEMBER_AREA_LIVE } from "@/lib/member-area";
import { GUETTAWAY_PROGRAM_ID, inquireHref } from "@/lib/routes";
import { siteIdFromHostname } from "@/lib/site-hosts";

/**
 * Which member area this is. An account belongs to the site the guest signed up on (cookies do not cross domains):
 *  - "guettaway": guettaways.com, only Guettaway. No Casa Nizuc bookings, Guettaway's own contact.
 *  - "main": dcvacations.com and dcpassovervacations.com, which show the whole site.
 */
export type MemberSite = "main" | "guettaway";

export async function getMemberSite(): Promise<MemberSite> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";
  return siteIdFromHostname(host) === "guettaway" ? "guettaway" : "main";
}

/** What a guest sees of a booking. The office has more statuses; the server will turn them into these. */
export type BookingStatus = "Waiting for payment" | "Paid" | "Cancelled";
export type RequestStatus = "Received" | "In progress" | "Closed";

export interface MemberBooking extends Booking {
  status: BookingStatus;
  bookedOn: string;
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
  phone: string;
  memberSince: string;
}

// SAMPLE DATA: invented guests on example.com, for the design only. The booking totals come from the website's real prices and rules.
const SAMPLE_MEMBERS: Record<MemberSite, Member> = {
  main: { fullName: "Rachel Stern", username: "rachelstern", email: "rachel.stern@example.com", phone: "+1 555 010 0142", memberSince: "2026-11-18" },
  guettaway: { fullName: "David Klein", username: "davidklein", email: "david.klein@example.com", phone: "+1 555 010 0177", memberSince: "2026-12-02" },
};

/**
 * The signed-in guest. Every page of the member area asks for it (or for the lists below, which do), so the check sits with the data: a check in
 * the layout alone hides the page but still sends its contents to the browser. The session check of the real accounts belongs here too.
 */
export function getMember(site: MemberSite): Member {
  if (!MEMBER_AREA_LIVE) notFound();
  return SAMPLE_MEMBERS[site];
}

export const todayIso = () => isoDate(new Date());

/** Passover 2027 begins on the evening of April 21, 2027, as the website says. */
export const PASSOVER_2027_START = "2027-04-21";

function sampleBooking(
  reference: string,
  pkg: Experience,
  start: string,
  days: number,
  bookedOn: string,
  [adults, kids, babies, infants]: [number, number, number, number],
  status: BookingStatus,
  hotel = ""
): MemberBooking {
  const { fullName: name, email, phone } = getMember("main");
  const selection = { pkg, start, end: addDays(start, days), adults, kids, babies, infants };
  const rates = ratesFromPages(CASA_NIZUC_SHABBAT_PAGE.prices, CASA_NIZUC_GKDE_PAGE.prices);
  return { ...selection, ...quote(selection, bookedOn, rates, SHOW_SOFT_OPENING_SPECIAL), name, email, phone, hotel, reference, status, bookedOn };
}

/** Casa Nizuc Shabbat and GKDE bookings. guettaways.com has none: they are not Guettaway. */
export function getSampleBookings(site: MemberSite, today: string): MemberBooking[] {
  if (site === "guettaway") return [];
  const friday = nextFriday(today);
  return [
    sampleBooking("CN-4821", "shabbat", addDays(friday, 7), 2, addDays(today, -6), [2, 2, 0, 0], "Paid", "84210377"),
    sampleBooking("CN-4907", "gkde", addDays(friday, 24), 4, addDays(today, -1), [2, 1, 0, 1], "Waiting for payment"),
    sampleBooking("CN-4416", "shabbat", addDays(friday, -35), 2, addDays(today, -52), [2, 0, 0, 0], "Paid"),
  ];
}

export function getSampleRequests(site: MemberSite, today: string): MemberRequest[] {
  getMember(site);
  const requests: MemberRequest[] =
    site === "guettaway"
      ? [
          {
            code: "RQ-1051",
            title: "Guettaway a Diamond Club production",
            form: "Inquiry",
            sentOn: addDays(today, -3),
            status: "In progress",
            details: [
              { label: "Hotel", value: "Waldorf Astoria Riviera Maya" },
              { label: "Guests", value: "2 adults, 3 children" },
              { label: "Rooms", value: "2" },
              { label: "Call me back", value: "Yes" },
            ],
          },
          {
            code: "RQ-1013",
            title: "Question about the day camp",
            form: "Contact Us message",
            sentOn: addDays(today, -21),
            status: "Closed",
            details: [{ label: "Message", value: "Which ages can join the day camp?" }],
          },
        ]
      : [
          {
            code: "RQ-1042",
            title: "Diamond Club Reserve at Kanai",
            form: "Inquiry",
            sentOn: addDays(today, -4),
            status: "In progress",
            details: [
              { label: "Hotel", value: "The St. Regis Kanai" },
              { label: "Guests", value: "2 adults, 2 children" },
              { label: "Rooms", value: "1" },
              { label: "Call me back", value: "Yes" },
            ],
          },
          {
            code: "RQ-1038",
            title: "Wedding / Destination Event",
            form: "Inquiry",
            sentOn: addDays(today, -1),
            status: "Received",
            details: [{ label: "Guests", value: "120" }, { label: "Call me back", value: "No" }],
          },
          {
            code: "RQ-0987",
            title: "Question about Shabbat meals",
            form: "Contact Us message",
            sentOn: addDays(today, -40),
            status: "Closed",
            details: [{ label: "Message", value: "Can we reserve a table next to our friends on Friday night?" }],
          },
        ];
  return requests.sort((a, b) => b.sentOn.localeCompare(a.sentOn));
}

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
