import type { DesignLink } from "@/components/shared/design";
import { CASA_NIZUC_HREF, WEDDINGS_HREF } from "@/lib/routes";

/** The About page of the year-round Casa Nizuc: the "About" links of the header and footer lead here on the Casa Nizuc pages (client 2026-11-30). */
export const CASA_NIZUC_ABOUT_HREF = `${CASA_NIZUC_HREF}/about`;

/** The News Feed of the year-round Casa Nizuc (client 2026-12-23): a header link between "About Casa Nizuc" and "Book Your Stay", on the Casa Nizuc pages only. */
export const CASA_NIZUC_NEWS_HREF = `${CASA_NIZUC_HREF}/news`;

/** The Casa Nizuc Contact Us page: the "Contact" link of the footer and the restaurants' booking buttons lead here on the Casa Nizuc pages. It has the Casa Nizuc header (logo and Marriott Bonvoy), email and Instagram. */
export const CASA_NIZUC_CONTACT_HREF = `${CASA_NIZUC_HREF}/contact`;

/** "Book Your Stay" opens Casa Nizuc's official Marriott page (URL from the client, 2026-11-22). */
export const BOOK_STAY_HREF = "https://www.marriott.com/en-us/hotels/cunan-casa-nizuc-a-tribute-portfolio-resort/overview/";

/**
 * Rooms & Suites of the year-round Casa Nizuc, on this site (client 2026-11-23: everything stays on the website until the visitor books;
 * only the "Book" buttons open Marriott).
 */
export const CASA_NIZUC_ROOMS_HREF = `${CASA_NIZUC_HREF}/rooms`;
export const CASA_NIZUC_RESORT_HREF = `${CASA_NIZUC_HREF}/resort`;
export const CASA_NIZUC_EXPERIENCES_HREF = `${CASA_NIZUC_HREF}/experiences`;

export function casaNizucRoomHref(roomId: string): string {
  return `${CASA_NIZUC_ROOMS_HREF}/${roomId}`;
}

/**
 * The pill navigation under the banner of every year-round Casa Nizuc page (no "About" pill since 2026-11-30: the header's About leads to the Casa Nizuc About page), from the client's page mockups and Zoom call (2026-11-29):
 * The Resort (instead of Overview), Rooms & Suites, Dining, Shabbat, Experiences & Packages (GKDE is opened from there, it is not
 * a tab of its own) and Events.
 */
export const CASA_NIZUC_SUB_NAV: DesignLink[] = [
  { label: "The Resort", href: CASA_NIZUC_RESORT_HREF },
  { label: "Rooms & Suites", href: CASA_NIZUC_ROOMS_HREF },
  { label: "Kosher Dining", href: `${CASA_NIZUC_HREF}/dining` },
  { label: "Shabbat", href: `${CASA_NIZUC_HREF}/shabbat` },
  { label: "Experiences & Packages", href: CASA_NIZUC_EXPERIENCES_HREF },
  // "Events" opens the main Weddings & Events page (client 2026-11-30).
  { label: "Events", href: WEDDINGS_HREF },
];

/**
 * Client 2026-12-09: the booking buttons do nothing for now ("we open it later"). Set to true and they open the booking page again.
 * The page itself, /casa-nizuc/book, stays where it is.
 */
export const EXPERIENCE_BOOKING_LIVE = true;

/**
 * The client's own payment page at Sola (PaymentSITE), shown in step 3 of /casa-nizuc/book: the payment of the Shabbat and GKDE bookings (client
 * 2026-12-31). It is LIVE everywhere, on a developer's computer too: a payment there charges a real card. Set to null to use our own card fields
 * (CardPaymentStep), which need the backend.
 */
export const SOLA_PAYMENT_SITE_URL: string | null = "https://secure.cardknox.com/diamondclubdestinationsllc";

/**
 * The "Book" and "Reserve" buttons and the floating tab on the right edge of the Shabbat and GKDE pages open the experience booking
 * (client 2026-12-08, the floating tabs 2026-12-10). The Inquire form is no longer used for them.
 */
export const SHABBAT_BOOKING_HREF = `${CASA_NIZUC_HREF}/book?experience=shabbat`;
export const GKDE_BOOKING_HREF = `${CASA_NIZUC_HREF}/book?experience=gkde`;
