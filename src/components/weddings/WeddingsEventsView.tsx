"use client";

import { SubNav } from "@/components/shared/design";
import type { DesignLink } from "@/components/shared/design";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CasaNizucOuSupervision, SHOW_OU_SUPERVISION } from "@/components/casaNizuc/CasaNizucOuSupervision";
import { WeddingsHero } from "./WeddingsHero";
import { WeddingsVision } from "./WeddingsVision";
import { WeddingsVenuesSection } from "./WeddingsVenuesSection";
import { WeddingsCulinarySection } from "./WeddingsCulinarySection";
import { WeddingsAccommodationsSection } from "./WeddingsAccommodationsSection";
import { WeddingsCapacitySection } from "./WeddingsCapacitySection";
import { WeddingsGallerySection } from "./WeddingsGallerySection";
import { WeddingsLocationSection } from "./WeddingsLocationSection";
import { WeddingsProductionSection } from "./WeddingsProductionSection";

/** Client 2026-12-07: the "Your Sanctuary" section (resort living card and the room cards) is off the Weddings & Events page, and so is its menu item. */
const SHOW_SANCTUARIES = false;

/** Client 2026-12-07: the "What Your Celebration Includes" section is off the Weddings & Events page, and so is its menu item. */
const SHOW_PRODUCTION = false;

const SUB_NAV_ITEMS: DesignLink[] = [
  { label: "Overview", href: "#overview" },
  { label: "Venues", href: "#venues" },
  { label: "Culinary & Kosher", href: "#culinary" },
  ...(SHOW_SANCTUARIES ? [{ label: "Sanctuaries", href: "#accommodations" }] : []),
  { label: "Capacities & Layout", href: "#capacities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  ...(SHOW_PRODUCTION ? [{ label: "Production", href: "#services" }] : []),
];

export function WeddingsEventsView() {
  return (
    <div className="dcv-site-page weddings-page pb-16">
      {/* Curved-bottom Hero with single Brochure Download button */}
      <WeddingsHero />

      {/* Floating Sticky Sub-Navigation */}
      <SubNav items={SUB_NAV_ITEMS} label="Weddings & Events Sections" />

      {/* Main Content Sections */}
      <WeddingsVision />
      <WeddingsVenuesSection />
      <WeddingsCulinarySection />
      {SHOW_SANCTUARIES && <WeddingsAccommodationsSection />}
      <WeddingsCapacitySection />
      <WeddingsGallerySection />
      <WeddingsLocationSection />

      {/* The OU supervision line at the bottom, which opens the OU pop-up (client 2026-12-07) */}
      {SHOW_OU_SUPERVISION && (
        <section className="dcv-wrap">
          <div className="dcv-lp-intro">
            <CasaNizucOuSupervision lines={CASA_NIZUC_PAGE.dining.introClosing} />
          </div>
        </section>
      )}
      {SHOW_PRODUCTION && <WeddingsProductionSection />}
    </div>
  );
}

export default WeddingsEventsView;
