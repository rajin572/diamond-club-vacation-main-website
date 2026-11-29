import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_EXPERIENCES_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { restaurantHref } from "./casaNizucDining";
import { CASA_NIZUC_RESORT_HREF, CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/** Where each experience opens. The Beach Club has no page of its own yet: it opens The Resort (Pools & Beach). */
const HREFS: Record<string, string> = {
  gkde: `${CASA_NIZUC_HREF}/gkde`,
  "beach-club": `${CASA_NIZUC_RESORT_HREF}#pools`,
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
      <CasaNizucHero image={AllImages.casaNizucTowerDay} kicker={page.eyebrow} title={page.title} subtitle={page.lead} />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {page.items.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          className={index % 2 ? "dcv-lp-band dcv-lp-band--cream" : "dcv-lp-band dcv-lp-band--white"}
          style={index === 0 ? { paddingTop: 96 } : undefined}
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
              <Link className="dcv-btn" href={HREFS[item.id]} style={{ marginTop: 12 }}>
                {item.cta}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CasaNizucKashrutBand title="Exceptional Hospitality, Exceptional Kashrut" line="Glatt Kosher Beit Yosef · Chalav Yisrael" />
    </>
  );
}
