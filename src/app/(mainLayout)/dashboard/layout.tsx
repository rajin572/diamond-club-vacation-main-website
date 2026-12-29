import type { Metadata } from "next";
import { MemberNav } from "@/components/member/MemberNav";
import { getMember, getMemberSite } from "@/components/member/member.data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { default: `My Account | ${siteConfig.name}`, template: `%s | ${siteConfig.name}` },
  robots: { index: false, follow: false },
};

/** The member area, inside the website's own header and footer: the account menu beside the page. */
export default async function MemberLayout({ children }: { children: React.ReactNode }) {
  const site = await getMemberSite();
  const { fullName, email } = getMember(site);
  const initials = fullName.split(" ").map((word) => word[0]).join("");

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
