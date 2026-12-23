import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";

/** One restaurant of the Dining page. `menuUrl` (a menu PDF) and `reservationUrl` (the restaurant's reservation platform) are filled in when the client sends them. */
export type DiningVenue = (typeof CASA_NIZUC_PAGE.dining.venues)[number] & { menuUrl?: string; reservationUrl?: string };
/**
 * OpenTable restaurant ids by restaurant slug (client 2026-12-22). "Book your table" opens that restaurant's OpenTable booking in a pop-up;
 * a restaurant without an id sends the guest to the Casa Nizuc contact page. Ashan's id (1561087) is assumed from the OpenTable menus the
 * client sent, Zait's (1561099) the client named. Add the other restaurants' ids here when they send them.
 */
export const OPENTABLE_RIDS: Record<string, string> = {
  ashan: "1561087",
  zait: "1561099",
};

/** The days a restaurant's hours of operation apply to, shown above the hours (client 2026-12-23: Ashan, Sunday - Thursday). A restaurant without an entry shows no days. */
export const HOURS_DAYS: Record<string, string> = {
  ashan: "Sunday – Thursday",
};

export type DiningMeal = (typeof CASA_NIZUC_PAGE.dining.meals)[number];

/**
 * The non-kosher restaurants (Brisa, La Boya) are off the year-round Casa Nizuc pages (client 2026-11-23): no card, no filter, no page.
 * Their data is kept; set this to true to bring them back.
 */
export const SHOW_NON_KOSHER_DINING = false;

export const DINING_VENUES: DiningVenue[] = CASA_NIZUC_PAGE.dining.venues.filter((venue) => SHOW_NON_KOSHER_DINING || venue.kosher);

export function restaurantHref(slug: string): string {
  return `${CASA_NIZUC_HREF}/restaurants/${slug}`;
}

export function getDiningVenue(slug: string): DiningVenue | undefined {
  return DINING_VENUES.find((venue) => venue.slug === slug);
}

/** The Dining page restaurant with this name (e.g. "Âshân"), for links from the GKDE page. */
export function getDiningVenueByName(name: string): DiningVenue | undefined {
  return DINING_VENUES.find((venue) => venue.name === name);
}

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** The meal services (with hours) in which a restaurant is named. */
export function getMealsForVenue(venueName: string, meals: DiningMeal[] = CASA_NIZUC_PAGE.dining.meals): DiningMeal[] {
  const name = plain(venueName);
  return meals.filter((meal) => plain(meal.where).includes(name));
}
