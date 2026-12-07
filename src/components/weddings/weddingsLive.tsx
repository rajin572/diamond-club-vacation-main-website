import type { Metadata } from "next";
import { ComingSoonView, buildComingSoonMetadata } from "@/components/comingSoon";
import { getComingSoonPage } from "@/data/pages/coming-soon.data";
import { AllImages } from "../../../public/images/AllImages";

/**
 * Switch for the Weddings & Events page, /weddings-events (client 2026-12-07: "this page is coming soon too").
 * false: the page shows Coming Soon and stays out of search results.
 * true: the real page comes back, nothing else has to change.
 */
export const WEDDINGS_EVENTS_LIVE = false;

const page = getComingSoonPage("weddings-events");

export const WEDDINGS_COMING_SOON_METADATA: Metadata = buildComingSoonMetadata(page);

export function WeddingsComingSoon() {
  return <ComingSoonView data={page} heroImage={AllImages.casaNizucGallery40} artImage={AllImages.casaNizucGallery40} />;
}
