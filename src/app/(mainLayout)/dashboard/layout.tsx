import type { Metadata } from "next";
import { MemberNav } from "@/components/member/MemberNav";
import { siteConfig } from "@/lib/site-config";
import { getMember, getMemberSite } from "@/service/MemberService/MemberServiceApi";

export const metadata: Metadata = {
  title: { default: `My Account | ${siteConfig.name}`, template: `%s | ${siteConfig.name}` },
  robots: { index: false, follow: false },
};

/** The member area, inside the website's own header and footer: the account menu beside the page. */
export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const { fullName, email } = await getMember();
  const site = await getMemberSite();
  const initials = fullName.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("");

  return (
    <div className="dcv-acc">
      <aside className="dcv-acc-side">
        <div className="dcv-acc-who">
          <span aria-hidden="true">{initials}</span>
          <div>
            <strong>{fullName}</strong>
            <small>{email}</small>
          </div>
        </div>
        <MemberNav guettaway={site === "guettaway"} />
      </aside>
      <div className="dcv-acc-main">{children}</div>
    </div>
  );
}
