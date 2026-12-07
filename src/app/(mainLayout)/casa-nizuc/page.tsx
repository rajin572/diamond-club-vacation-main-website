import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { CasaNizucView } from "@/components/casaNizuc";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../../public/images/AllImages";

const description =
  "Casa Nizuc, Cancún: the kosher resort that has it all. Five kosher dining destinations, an on-site synagogue, Shabbat elevators, a full Shabbat service, GKDE, holiday programs and kosher weddings and celebrations.";

const liveMetadata: Metadata = {
  title: "Casa Nizuc | The Kosher Resort That Has It All",
  description,
  alternates: { canonical: CASA_NIZUC_HREF },
  openGraph: {
    title: `Casa Nizuc | The Kosher Resort That Has It All | ${siteConfig.name}`,
    description,
    url: CASA_NIZUC_HREF,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: AllImages.casa2.src, alt: "Casa Nizuc, Cancún" }],
  },
};

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE ? liveMetadata : CASA_NIZUC_COMING_SOON_METADATA;

/** The year-round Casa Nizuc, at /casa-nizuc (client 2026-10-22), separate from Diamond Blue's Casa Nizuc. Coming Soon while CASA_NIZUC_YEAR_ROUND_LIVE is false. */
export default function CasaNizucPage() {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;
  return <CasaNizucView />;
}
