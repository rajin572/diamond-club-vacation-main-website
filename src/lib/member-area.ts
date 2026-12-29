/**
 * The member area: sign-up, password pages and /dashboard, where a guest follows their own requests and bookings.
 * Design only for now, with sample data and no server behind it. It opens on the developer's computer (`npm run dev`) and answers "not found" on
 * every published site. Set to true when the accounts work.
 */
export const MEMBER_AREA_LIVE = process.env.NODE_ENV !== "production";

export const DASHBOARD_HREF = "/dashboard";
export const SIGN_UP_HREF = "/sign-up";
export const FORGOT_PASSWORD_HREF = "/forgot-password";
export const SET_PASSWORD_HREF = "/set-password";

export function isDashboardPath(pathname: string | null): boolean {
  return pathname === DASHBOARD_HREF || Boolean(pathname?.startsWith(`${DASHBOARD_HREF}/`));
}
