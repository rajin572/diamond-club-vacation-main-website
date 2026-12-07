import type { Metadata } from "next";
import { ComingSoonView, buildComingSoonMetadata } from "@/components/comingSoon";
import { getComingSoonPage } from "@/data/pages/coming-soon.data";
import { AllImages } from "../../../public/images/AllImages";

/**
 * Switch for the year-round Casa Nizuc, every page under /casa-nizuc (client 2026-12-07: "all year round needs to go offline, coming soon").
 * false: each of those pages shows the Coming Soon page, as it did before (and stays out of search results).
 * true: the real pages come back, nothing else has to change. Passover → Diamond Blue → Casa Nizuc is a separate page and is not affected.
 */
export const CASA_NIZUC_YEAR_ROUND_LIVE = false;

const page = getComingSoonPage("casa-nizuc");

export const CASA_NIZUC_COMING_SOON_METADATA: Metadata = buildComingSoonMetadata(page);

export function CasaNizucComingSoon() {
  return <ComingSoonView data={page} heroImage={AllImages.series.casa[0]} artImage={AllImages.homeCasaNizuc} />;
}
