import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_ABOUT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { BOOK_STAY_HREF, CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

// Hidden for now (2026-12-13). Set to true to show the Executive Chef Donny Rogoff section again.
const SHOW_CHEF_SECTION = false;

/**
 * About page with the client's words (2026-11-30): the introduction, "Our vision", "The people behind the experience" (Diamond Club Vacations)
 * and the closing line with Book Your Stay (Marriott) and Discover GKDE. The photos and the design are the site's own.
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
          <h2 className="dcv-lp-title" style={{ marginBottom: 12 }}>
            {page.introTitle}
          </h2>
          <p className="dcv-lp-accent" style={{ marginBottom: 22 }}>
            {page.subtitle}
          </p>
          {page.intro.map((paragraph) => (
            <p key={paragraph} className="dcv-lp-body">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Our vision */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-row">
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
            <p className="dcv-lp-eyebrow" style={{ marginTop: 22 }}>
              {page.vision.line}
            </p>
          </div>
        </div>
      </section>

      {/* The people behind the experience */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-intro">
          <p className="dcv-lp-eyebrow">{page.people.eyebrow}</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 12 }}>
            {page.people.title}
          </h2>
          <p className="dcv-lp-accent" style={{ marginBottom: 22 }}>
            {page.people.subtitle}
          </p>
          {page.people.paragraphs.map((paragraph) => (
            <p key={paragraph} className="dcv-lp-body">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Executive Chef: the photo is a wide banner, so it sits above the words */}
      {SHOW_CHEF_SECTION && (
        <section className="dcv-lp-band dcv-lp-band--white">
          <div className="dcv-lp-inner dcv-lp-intro">
            <Image className="dcv-lp-chefphoto" src={page.chef.image} alt={page.chef.title} sizes="(max-width: 1000px) 100vw, 900px" />
            <h2 className="dcv-lp-title" style={{ marginBottom: 12 }}>
              {page.chef.title}
            </h2>
            <p className="dcv-lp-accent" style={{ marginBottom: 22 }}>
              {page.chef.subtitle}
            </p>
            {page.chef.paragraphs.map((paragraph) => (
              <p key={paragraph} className="dcv-lp-body">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Closing line: stay on Marriott, or the dining package */}
      <section className="dcv-lp-photoband">
        <Image src={page.closing.image} alt="" fill sizes="100vw" />
        <div className="dcv-lp-inner">
          <h2>{page.closing.title}</h2>
          <div className="dcv-lp-cta-buttons">
            <a className="dcv-btn" href={BOOK_STAY_HREF} target="_blank" rel="noopener noreferrer" aria-label={`${page.closing.book} on Marriott (opens in a new tab)`}>
              {page.closing.book}
            </a>
            <Link className="dcv-btn dcv-btn--light" href={`${CASA_NIZUC_HREF}/gkde`}>
              {page.closing.gkde}
            </Link>
          </div>
        </div>
      </section>

      <CasaNizucKashrutBand />
      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={CASA_NIZUC_HREF}>
          ← Back to Casa Nizuc
        </Link>
      </p>
    </>
  );
}
