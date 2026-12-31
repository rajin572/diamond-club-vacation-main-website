import { cookies } from "next/headers";
import { SESSION_SECONDS, SIGNED_IN_COOKIE } from "./member-area";

/** The session of a member. httpOnly: only the server can read it, never a script in the page. */
const ACCESS_TOKEN_COOKIE = "diamond_club_vacation_access_token";

// Helper function to get the session token from cookies
export const getAuthToken = async () => {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
};

/** Only in a server action or a route: a page cannot change cookies while it renders. */
export const saveSession = async (accessToken: string) => {
  const cookieStore = await cookies();
  const options = {
    path: "/",
    maxAge: SESSION_SECONDS,
    sameSite: "lax" as const,
    // `npm run dev` runs over http, where the browser would refuse a secure cookie
    secure: process.env.NODE_ENV === "production",
  };
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, { ...options, httpOnly: true });
  cookieStore.set(SIGNED_IN_COOKIE, "1", options);
};

/** Only in a server action or a route, like saveSession. */
export const deleteSession = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(SIGNED_IN_COOKIE);
};
