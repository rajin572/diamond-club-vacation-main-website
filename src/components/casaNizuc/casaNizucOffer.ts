/** The soft opening banner and struck-through prices of the Shabbat and GKDE pricing (and the booking's discount line). The offer is valid through January 25, 2027: set to false after that. */
export const SHOW_SOFT_OPENING_SPECIAL = true;

/**
 * TEMPORARY, for testing real payments (owner 2026-12-31): the GKDE price of one adult per day in the booking, in place of the $200 of the GKDE page.
 * Set to null before the live site is updated, otherwise guests really pay this price.
 */
export const TEST_GKDE_ADULT_PRICE: number | null = 5;
