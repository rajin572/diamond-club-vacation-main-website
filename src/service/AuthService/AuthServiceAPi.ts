"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import type { ApiResult } from "@/lib/api-result";
import { fetchApi, fetchWithAuth, readApi } from "@/lib/fetchWraper";
import { deleteSession, saveSession } from "@/lib/getAuthToken";
import { DASHBOARD_HREF } from "@/lib/member-area";
import { LOGIN_HREF } from "@/lib/routes";
import { isGuettawayHost, type Member } from "@/components/member/member.data";

const send = (method: string, body: object, headers?: HeadersInit): RequestInit => ({ method, headers, body: JSON.stringify(body) });

/** The API answers the same for an email that has an account, so nobody can find out who has one. */
export async function registerUser({ fullName, email, username, password }: { fullName: string; email: string; username: string; password: string }): Promise<ApiResult> {
  const site = (await isGuettawayHost()) ? "guettaway" : "diamond-club";
  return readApi(fetchApi("/users/create", send("POST", { fullName, email, username, password, site })));
}

/** For the link of a sign-up and the one of a new email. `username` only when the chosen one was taken in the meantime. */
export async function verifyEmail({ token, password, username }: { token: string; password: string; username?: string }): Promise<ApiResult> {
  const result = await readApi(fetchApi("/users/verify-email", send("POST", { token, password, username })));
  if (!result.success) return result;
  redirect(`${LOGIN_HREF}?notice=email`);
}

export async function loginUser({ username, password }: { username: string; password: string }): Promise<ApiResult> {
  const login = username.trim();
  const who = login.includes("@") ? { email: login } : { username: login };
  const result = await readApi<{ accessToken: string; user: { role: string } }>(fetchApi("/auth/login", send("POST", { ...who, password })));
  if (!result.success) return result;
  // This login is for guests only: the office has its own dashboard
  if (result.data.user.role !== "user") return { success: false, status: 403, message: "Permission denied" };

  await saveSession(result.data.accessToken);
  redirect(DASHBOARD_HREF);
}

export async function forgetPassword({ email }: { email: string }): Promise<ApiResult> {
  const result = await readApi(fetchApi("/auth/forgot-password-otpByEmail", send("POST", { email })));
  // The answer has a token for the code screen of the office, which must not reach the page
  return result.success ? { ...result, data: null } : result;
}

/** `token` is the one of the emailed link. */
export async function resetPassword({ token, newPassword, confirmPassword }: { token: string; newPassword: string; confirmPassword: string }): Promise<ApiResult> {
  return readApi(fetchApi("/auth/forgot-password-reset", send("PATCH", { newPassword, confirmPassword }, { token })));
}

/** A new password ends every session, this one too. */
export async function changeUserPassword(body: { oldPassword: string; newPassword: string; confirmPassword: string }): Promise<ApiResult> {
  const result = await readApi(fetchWithAuth("/auth/change-password", send("PATCH", body)));
  if (!result.success) return result;
  await deleteSession();
  redirect(`${LOGIN_HREF}?notice=password`);
}

/** Send only what changes: sending the old email again calls off a new one that waits for its link. */
export async function updateMyDetails(changes: Partial<Pick<Member, "fullName" | "email" | "phone">>): Promise<ApiResult<Member>> {
  const result = await readApi<Member>(fetchWithAuth("/member/me", send("PATCH", changes)));
  if (result.success) refresh();
  return result;
}

export async function deleteMyAccount({ password }: { password: string }): Promise<ApiResult> {
  const result = await readApi(fetchWithAuth("/users/delete-my-account", send("DELETE", { password })));
  if (!result.success) return result;
  await deleteSession();
  redirect("/");
}

export async function logout() {
  await deleteSession();
  redirect(LOGIN_HREF);
}
