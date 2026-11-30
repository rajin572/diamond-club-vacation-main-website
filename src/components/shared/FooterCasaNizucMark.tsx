"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { AllImages } from "../../../public/images/AllImages";

/** Casa Nizuc pages only (client 2026-11-30): the Diamond Club seal on the left of "DIAMOND CLUB VACATIONS" in the footer. */
export function FooterCasaNizucMark() {
  const pathname = usePathname();
  if (!pathname || (pathname !== "/casa-nizuc" && !pathname.startsWith("/casa-nizuc/"))) return null;

  return (
    <span className="dcv-footer-seal" data-hide-on="guettaway">
      <Image src={AllImages.logo} alt="Diamond Club Vacations" width={54} height={54} />
    </span>
  );
}

export default FooterCasaNizucMark;
