import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { getBaseUrl } from "@/helpers/config/envConfig";
import { NO_ANSWER, type ApiResult } from "./api-result";
import { deleteSession, getAuthToken } from "./getAuthToken";
import { SESSION_ENDED_HREF } from "./member-area";
import { LOGIN_HREF } from "./routes";

// Every request to the API is made here, on the server (server components and server actions), and never kept (`no-store`).

/** A request without a session. It passes on the guest's address, otherwise all guests would share one limit of the API. */
export const fetchApi = async (url: string, options: RequestInit = {}) => {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return fetch(getBaseUrl() + url, {
    cache: "no-store",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}),
      ...options.headers,
    },
  });
};

/** There is no refresh token: deletes the session and opens the login page. */
const endSession = async (): Promise<never> => {
  let isDeleted = true;
  try {
    await deleteSession();
  } catch {
    // A page cannot change cookies while it renders, only a server action or a route can
    isDeleted = false;
  }
  redirect(isDeleted ? LOGIN_HREF : SESSION_ENDED_HREF);
};

/** A request of the signed-in member. Without a session, or when the API no longer accepts it (401), the login page opens. */
export const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const accessToken = await getAuthToken();
  if (!accessToken) return redirect(LOGIN_HREF);

  const response = await fetchApi(url, { ...options, headers: { ...options.headers, token: accessToken } });
  return response.status === 401 ? endSession() : response;
};

/** Reads the answer of one of the two above: `{ success, message, data }`, with the problem of each field in `errorSources`. */
export const readApi = async <T,>(request: Promise<Response>): Promise<ApiResult<T>> => {
  try {
    const response = await request;
    const body = await response.json().catch(() => null);
    const { status } = response;
    if (response.ok && body?.success) return { success: true, status, message: body.message ?? "", data: body.data };
    const fields: string = (body?.errorSources ?? []).map((source: { message?: string }) => source.message).filter(Boolean).join(". ");
    return { success: false, status, message: (body?.message === "Validation Error" && fields) || body?.message || "Something went wrong. Please try again." };
  } catch (error) {
    unstable_rethrow(error); // the redirect to the login page
    return NO_ANSWER;
  }
};
