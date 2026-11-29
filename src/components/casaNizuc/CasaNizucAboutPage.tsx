import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_ABOUT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/**
 * About page, as in the client's mockup (2026-11-29): purely informational, with no packages and no booking buttons. The introduction, the
 * concept and the vision behind the experience (Diamond Club Vacations). The text is the mockup's; the photos and colours are the site's own.
 */
export function CasaNizucAboutPage() {
  const page = CASA_NIZUC_ABOUT_PAGE;

  return (
    <>
      <CasaNizucHero image={AllImages.casaNizucTowerDay} kicker={page.eyebrow} title={page.title} subtitle={page.subtitle} />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {/* Introduction */}
      <section className="dcv-lp-band" style={{ paddingTop: 96 }}>
        <div className="dcv-lp-inner dcv-lp-intro">
          <p className="dcv-lp-eyebrow">{page.eyebrow}</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
            {page.subtitle}
          </h2>
          {page.intro.map((paragraph) => (
            <p key={paragraph} className="dcv-lp-body">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Our concept */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-row">
          <div className="dcv-lp-photo">
            <Image src={page.concept.image} alt={page.concept.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div>
            <p className="dcv-lp-eyebrow">{page.concept.eyebrow}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.concept.title}
            </h2>
            {page.concept.paragraphs.map((paragraph) => (
              <p key={paragraph} className="dcv-lp-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* The vision behind the experience */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-row dcv-lp-row--flip">
          <div className="dcv-lp-photo">
            <Image src={page.vision.image} alt={page.vision.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div>
            <p className="dcv-lp-eyebrow">{page.vision.eyebrow}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.vision.title}
            </h2>
            {page.vision.paragraphs.map((paragraph) => (
              <p key={paragraph} className="dcv-lp-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="dcv-lp-photoband">
        <Image src={page.closingImage} alt="" fill sizes="100vw" />
        <div className="dcv-lp-inner">
          <p className="dcv-lp-eyebrow" style={{ color: "#e4bd60", margin: "0 auto 12px" }}>
            Diamond Club Vacations
          </p>
          <h2>Exceptional destinations, gourmet kosher cuisine, personalized hospitality</h2>
        </div>
      </section>

      <CasaNizucKashrutBand title="Exceptional Hospitality, Exceptional Kashrut" line="Glatt Kosher Beit Yosef · Chalav Yisrael" />
      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={CASA_NIZUC_HREF}>
          ← Back to Casa Nizuc
        </Link>
      </p>
    </>
  );
}
