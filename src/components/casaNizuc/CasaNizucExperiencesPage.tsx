import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_EXPERIENCES_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { restaurantHref } from "./casaNizucDining";
import { CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/** Where each experience opens. The Beach Club has no page of its own yet: it opens The Resort (Pools & Beach). */
const HREFS: Record<string, string> = {
  gkde: `${CASA_NIZUC_HREF}/gkde`,
  ofek: restaurantHref("ofek"),
  calendar: `${CASA_NIZUC_HREF}/calendar`,
};

/**
 * Experiences & Packages, as in the client's mockup (2026-11-29: Beach Club, Ofek Rooftop, Calendar of Events) with the GKDE package first
 * (client, Zoom call 2026-11-29: GKDE is no tab of its own, it sits inside Experiences & Packages). The text is the mockup's; the photos
 * and colours are the site's own.
 */
export function CasaNizucExperiencesPage() {
  const page = CASA_NIZUC_EXPERIENCES_PAGE;

  return (
    <>
      <CasaNizucHero image={AllImages.casaNizucExperiencesHero} kicker={page.eyebrow} title={page.title} subtitle={page.lead} />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {/* Introduction (client 2026-12-07) */}
      <section className="dcv-lp-band dcv-lp-band--white" style={{ paddingBottom: 0 }}>
        <div className="dcv-lp-inner dcv-lp-intro">
          <h2 className="dcv-lp-title">{page.intro.title}</h2>
          <p className="dcv-lp-body">{page.intro.text}</p>
        </div>
      </section>

      {page.items.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          className={index % 2 ? "dcv-lp-band dcv-lp-band--cream" : "dcv-lp-band dcv-lp-band--white"}
          style={index === 0 ? { paddingTop: 56 } : undefined}
        >
          <div className={index % 2 ? "dcv-lp-inner dcv-lp-row dcv-lp-row--flip" : "dcv-lp-inner dcv-lp-row"}>
            <div className="dcv-lp-photo">
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
            </div>
            <div>
              <p className="dcv-lp-eyebrow">{item.eyebrow}</p>
              <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
                {item.title}
              </h2>
              <p className="dcv-lp-body">{item.text}</p>
              {HREFS[item.id] ? (
                <Link className="dcv-btn" href={HREFS[item.id]} style={{ marginTop: 12 }}>
                  {item.cta}
                </Link>
              ) : (
                // Beach Club is coming soon: the button stays, but goes nowhere (client, 2026-12-07).
                <span className="dcv-btn" style={{ marginTop: 12, cursor: "default", transform: "none", boxShadow: "0 8px 18px rgba(170, 117, 31, 0.22)" }}>
                  {item.cta}
                </span>
              )}
            </div>
          </div>
        </section>
      ))}

      <CasaNizucKashrutBand />
    </>
  );
}
