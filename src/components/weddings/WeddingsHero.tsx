"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { WEDDINGS_PAGE_DATA } from "@/data/pages/weddings.data";

const SHOW_BROCHURE_BUTTON = false;

export function WeddingsHero() {
  const { hero } = WEDDINGS_PAGE_DATA;

  return (
    <section className="dcv-hero">
      <Image
        src={hero.image}
        alt="Weddings & Destination Events at Casa Nizuc"
        priority
        sizes="100vw"
        quality={92}
        style={{ objectPosition: "50% 50%" }}
      />
      <div className="dcv-copy">
        <div className="dcv-kicker">{hero.kicker}</div>
        <h1>{hero.headline}</h1>
        <div className="dcv-hero-subtitle">{hero.subtext}</div>
        {/* Client 2026-12-07: the Brochure button came off the Weddings & Events hero. Set SHOW_BROCHURE_BUTTON to true to bring it back. */}
        {SHOW_BROCHURE_BUTTON && (
          <div className="dcv-hero-actions">
            <a
              className="dcv-btn dcv-brochure-btn"
              href={hero.brochureHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the Casa Nizuc Wedding Presentation in a new tab"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Brochure</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
