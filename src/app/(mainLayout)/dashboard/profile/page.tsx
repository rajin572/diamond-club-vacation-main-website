import type { Metadata } from "next";
import { niceDate } from "@/components/casaNizuc/casaNizucBookingRules";
import { PageTitle } from "@/components/member/MemberBlocks";
import { ProfileForms } from "@/components/member/ProfileForms";
import { getMember } from "@/service/MemberService/MemberServiceApi";

export const metadata: Metadata = { title: "My Details" };

export default async function MemberProfilePage() {
  const member = await getMember();
  return (
    <>
      <PageTitle title="My details" text={`Member since ${niceDate(member.memberSince)}`} />
      <ProfileForms member={member} />
    </>
  );
}
