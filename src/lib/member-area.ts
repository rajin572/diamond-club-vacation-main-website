/**
 * The member area: sign-up, password pages and /dashboard, where a guest follows their own requests and bookings.
 * It works with the API (`NEXT_PUBLIC_BASE_API`). It opens on the developer's computer (`npm run dev`) and answers "not found" on every published
 * site. Set to true when the sign-up of the API is open.
 */
export const MEMBER_AREA_LIVE = process.env.NODE_ENV !== "production";

export const DASHBOARD_HREF = "/dashboard";
export const SIGN_UP_HREF = "/sign-up";
export const FORGOT_PASSWORD_HREF = "/forgot-password";
export const SET_PASSWORD_HREF = "/set-password";
export const VERIFY_EMAIL_HREF = "/verify-email";
/** Deletes the session cookie and opens the login page (a route, src/app/session-ended). */
export const SESSION_ENDED_HREF = "/session-ended";

export function isDashboardPath(pathname: string | null): boolean {
  return pathname === DASHBOARD_HREF || Boolean(pathname?.startsWith(`${DASHBOARD_HREF}/`));
}

/**
 * "1" while a member is signed in, for the button in the header: the session itself cannot be read in the browser, and reading it on the server would
 * stop every page from being static. It gives no access to anything.
 */
export const SIGNED_IN_COOKIE = "diamond_club_vacation_signed_in";
/** Both cookies of a session last 7 days, like the session of the API. */
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

/** Only in the browser. */
export const hasSignedInCookie = () => document.cookie.split("; ").includes(`${SIGNED_IN_COOKIE}=1`);
