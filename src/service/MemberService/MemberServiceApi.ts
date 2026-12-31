import { cache } from "react";
import { notFound } from "next/navigation";
import { isGuettawayHost, type Member, type MemberBooking, type MemberOverview, type MemberRequest, type MemberSite } from "@/components/member/member.data";
import { fetchWithAuth, readApi } from "@/lib/fetchWraper";
import { MEMBER_AREA_LIVE } from "@/lib/member-area";

/**
 * What the signed-in guest sees in the member area. Every page asks for its data here, so the session is checked with the data: a check in the
 * layout alone hides the page but still sends its contents to the browser.
 */
const read = async <T,>(url: string): Promise<T> => {
  if (!MEMBER_AREA_LIVE) notFound();
  const result = await readApi<T>(fetchWithAuth(url));
  if (!result.success) throw new Error(result.message);
  return result.data;
};

/** The layout and the page both need it: `cache` makes it one request. */
export const getMember = cache(() => read<Member>("/member/me"));

export const getOverview = () => read<MemberOverview>("/member/overview");

/** Without a `limit` the API answers the whole list. */
export const getBookings = async () => (await read<{ data: MemberBooking[] }>("/member/bookings")).data;
export const getRequests = async () => (await read<{ data: MemberRequest[] }>("/member/requests")).data;

/** guettaways.com, and an account made there, shows only Guettaway: no Casa Nizuc bookings, Guettaway's own contact. */
export async function getMemberSite(): Promise<MemberSite> {
  const { site } = await getMember();
  return site === "guettaway" || (await isGuettawayHost()) ? "guettaway" : "main";
}
