import Image from "next/image";
import Link from "next/link";
import { DesignCard, DetailHero, SubNav, Wrap } from "@/components/shared/design";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_LANDING } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucBrandBand, CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CASA_NIZUC_RESORT_HREF, CASA_NIZUC_ROOMS_HREF, CASA_NIZUC_EXPERIENCES_HREF, CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/**
 * The year-round Casa Nizuc page, /casa-nizuc, as in the client's landing mockup (2026-11-29): the banner, six boxes (Rooms & Suites,
 * Kosher Dining, Shabbat, Beach Club, La Aldea, Events), "Discover The Resort", the kashrut line and the Diamond Club line.
 * The text is the mockup's; the photos and colours are the site's own. The banner is the one the client approved on 2026-11-22
 * (no lead text, no buttons under the title).
 */
export function CasaNizucView() {
  const { hero } = CASA_NIZUC_PAGE;
  const page = CASA_NIZUC_LANDING;

  return (
    <>
      <DetailHero
        className="dcv-hero--casa-main"
        imagePosition="center 40%"
        image={hero.image}
        kicker="Tribute Portfolio Resort"
        title="A NEW STANDARD IN KOSHER HOSPITALITY"
        logo={{ image: AllImages.casaNizucLogoWhite, alt: "Casa Nizuc Resort & Spa", position: "top", height: 180 }}
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {/* Six boxes, each opening where that experience is */}
      <Wrap id="overview">
        <div className="dcv-grid3">
          <DesignCard image={page.rooms.image} alt={page.rooms.title} title={page.rooms.title} href={CASA_NIZUC_ROOMS_HREF} linkLabel="View rooms & suites →" />
          <DesignCard image={page.dining.image} alt={page.dining.title} title={page.dining.title} href={`${CASA_NIZUC_HREF}/dining`} linkLabel="Explore dining →" />
          <DesignCard image={page.shabbat.image} alt={page.shabbat.title} title={page.shabbat.title} href={`${CASA_NIZUC_HREF}/shabbat`} linkLabel="Explore Shabbat →" />
          <DesignCard
            image={page.beachClub.image}
            alt={page.beachClub.title}
            title={page.beachClub.title}
            description={page.beachClub.note}
            href={`${CASA_NIZUC_EXPERIENCES_HREF}#beach-club`}
          />
          <DesignCard
            image={page.laAldea.image}
            alt={page.laAldea.title}
            title={page.laAldea.title}
            description={page.laAldea.note}
            href={`${CASA_NIZUC_RESORT_HREF}#la-aldea`}
          />
          <DesignCard image={page.events.image} alt={page.events.title} title={page.events.title} href={`${CASA_NIZUC_HREF}/events`} linkLabel="Explore events →" />
        </div>
      </Wrap>

      {/* Discover the resort */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-row">
          <div>
            <p className="dcv-lp-eyebrow">{page.resort.eyebrow}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.resort.title}
            </h2>
            <p className="dcv-lp-body">{page.resort.text}</p>
            <Link className="dcv-btn" href={CASA_NIZUC_RESORT_HREF} style={{ marginTop: 12 }}>
              {page.resort.cta} →
            </Link>
          </div>
          <div className="dcv-lp-photo">
            <Image src={page.resort.image} alt={page.resort.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <CasaNizucKashrutBand title={page.kashrut.title} line={page.kashrut.line} />
      <CasaNizucBrandBand text={page.brand} />
    </>
  );
}

export default CasaNizucView;
