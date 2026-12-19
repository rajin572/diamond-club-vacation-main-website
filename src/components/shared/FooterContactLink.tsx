"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CASA_NIZUC_CONTACT_HREF } from "../casaNizuc/casaNizucNav";

/** Footer "Contact": the Casa Nizuc Contact Us page on the Casa Nizuc pages, the main Contact Us page elsewhere. */
export function FooterContactLink({ label, hiddenOn }: { label: string; hiddenOn?: string }) {
  const pathname = usePathname();
  const onCasaNizuc = pathname === "/casa-nizuc" || Boolean(pathname?.startsWith("/casa-nizuc/"));
  return (
    <Link href={onCasaNizuc ? CASA_NIZUC_CONTACT_HREF : "/contact"} data-hide-on={hiddenOn}>
      {label}
    </Link>
  );
}

export default FooterContactLink;
