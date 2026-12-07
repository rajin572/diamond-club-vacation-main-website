import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_RESORT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucKashrutBand, CasaNizucPhotoCard } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { CASA_NIZUC_EXPERIENCES_HREF, CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/**
 * The Resort page (client mockup 2026-11-29; it replaces the Overview page): pools and beach, sports and fitness, family and
 * entertainment, La Aldea Village and what is coming soon. The text is the mockup's; the photos and colours are the site's own.
 */
export function CasaNizucResortPage() {
  const page = CASA_NIZUC_RESORT_PAGE;

  return (
    <>
      <CasaNizucHero image={AllImages.casaNizucTowerDay} kicker={page.eyebrow} title={page.title} />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {/* Pools & Beach */}
      <section id="pools" className="dcv-lp-band" style={{ paddingTop: 56 }}>
        <div className="dcv-lp-inner">
          <div className="dcv-lp-intro" style={{ marginBottom: 64 }}>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.title}
            </h2>
            <h3 className="dcv-lp-lead-title">{page.introTitle}</h3>
            <p className="dcv-lp-body">{page.intro}</p>
          </div>
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <h2 className="dcv-lp-title">{page.poolsTitle}</h2>
          </div>
          <div className="dcv-grid2">
            {page.pools.map((pool) => (
              <CasaNizucPhotoCard
                key={pool.title}
                image={pool.image}
                title={pool.title}
                text={pool.text}
                tag={pool.tag}
                action={
                  pool.link ? (
                    <Link className="dcv-link" href={`${CASA_NIZUC_EXPERIENCES_HREF}#beach-club`} style={{ marginTop: 12 }}>
                      {pool.link} →
                    </Link>
                  ) : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sports & Fitness */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner">
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <p className="dcv-lp-eyebrow">Active days</p>
            <h2 className="dcv-lp-title">{page.sportsTitle}</h2>
          </div>
          <div className="dcv-grid2">
            {page.sports.map((item) => (
              <CasaNizucPhotoCard key={item.title} image={item.image} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>

      {/* Family & Entertainment */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner">
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <p className="dcv-lp-eyebrow">Fun for everyone</p>
            <h2 className="dcv-lp-title">{page.familyTitle}</h2>
          </div>
          <div className="dcv-grid2">
            {page.family.map((item) => (
              <CasaNizucPhotoCard key={item.title} image={item.image} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>

      {/* Our On Site Shul (client 2026-12-07), between Family & Entertainment and La Aldea */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        {/* Heading on top and one big box under it, like Family & Entertainment (client 2026-12-07) */}
        <div className="dcv-lp-inner">
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <h2 className="dcv-lp-title">{page.shul.title}</h2>
          </div>
          <div className="dcv-lp-singlebox">
            <CasaNizucPhotoCard image={page.shul.image} title="" alt={page.shul.title} text={page.shul.text} />
          </div>
        </div>
      </section>

      {/* La Aldea Village */}
      <section id="la-aldea" className="dcv-lp-photoband">
        <Image src={page.laAldea.image} alt="" fill sizes="100vw" />
        <div className="dcv-lp-inner">
          <p className="dcv-lp-eyebrow" style={{ color: "#e4bd60", margin: "0 auto 12px" }}>
            {page.laAldea.eyebrow}
          </p>
          <h2>{page.laAldea.title}</h2>
          <p>{page.laAldea.text}</p>
          <p style={{ color: "#e4bd60", fontWeight: 500, marginBottom: 0 }}>{page.laAldea.award}</p>
        </div>
      </section>

      {/* Coming soon */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.soonEyebrow}</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 44 }}>
            {page.soonTitle}
          </h2>
          <div className="dcv-grid2 dcv-lp-soon">
            {page.soon.map((item) => (
              <CasaNizucPhotoCard key={item.title} image={item.image} title={item.title} text={item.text} tag="Coming soon" />
            ))}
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
