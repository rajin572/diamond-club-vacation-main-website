"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CASA_NIZUC_ABOUT_HREF } from "../casaNizuc/casaNizucNav";

/** Footer "About": the Casa Nizuc About page on the Casa Nizuc pages (client 2026-11-30), the main About page elsewhere. */
export function FooterAboutLink({ label, hiddenOn }: { label: string; hiddenOn?: string }) {
  const pathname = usePathname();
  const onCasaNizuc = pathname === "/casa-nizuc" || Boolean(pathname?.startsWith("/casa-nizuc/"));
  return (
    <Link href={onCasaNizuc ? CASA_NIZUC_ABOUT_HREF : "/about"} data-hide-on={hiddenOn}>
      {label}
    </Link>
  );
}

export default FooterAboutLink;
