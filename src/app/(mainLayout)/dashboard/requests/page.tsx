import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageTitle, RequestCard } from "@/components/member/MemberBlocks";
import { newRequestHref } from "@/components/member/member.data";
import { getMemberSite, getRequests } from "@/service/MemberService/MemberServiceApi";

export const metadata: Metadata = { title: "My Requests" };

export default async function MemberRequestsPage() {
  const [site, requests] = await Promise.all([getMemberSite(), getRequests()]);

  return (
    <>
      <PageTitle
        title="My requests"
        text="The inquiries and messages you sent us, and where they stand."
        action={<Link className="dcv-btn" href={newRequestHref(site)}>NEW REQUEST</Link>}
      />
      <div className="dcv-acc-list">
        {requests.length > 0 ? (
          requests.map((request) => <RequestCard key={request.code} request={request} />)
        ) : (
          <EmptyState title="No requests yet" text="When you send us an inquiry or a message, you can follow it here." />
        )}
      </div>
    </>
  );
}
