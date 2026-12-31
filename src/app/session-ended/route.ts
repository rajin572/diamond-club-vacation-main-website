import { redirect } from "next/navigation";
import { deleteSession } from "@/lib/getAuthToken";
import { LOGIN_HREF } from "@/lib/routes";

/** The API no longer accepts the session of a member (see fetchWraper): a page cannot delete a cookie while it renders, so it comes here. */
export async function GET() {
  await deleteSession();
  redirect(LOGIN_HREF);
}
