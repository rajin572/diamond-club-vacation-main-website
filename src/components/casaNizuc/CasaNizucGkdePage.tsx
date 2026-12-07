import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_GKDE_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucBookFloat, CasaNizucFaq, CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { CASA_NIZUC_SUB_NAV, GKDE_INQUIRE_HREF } from "./casaNizucNav";

/** Set to true to make the hero "Book Your Dining Package" button open the inquiry form again. */
const GKDE_HERO_BUTTON_LIVE = false;

/**
 * GKDE page, as in the client's mockup (2026-11-29): the package, what is included, the culinary collection, the daily prices, how to
 * book (the stay on Marriott, the package here) and the questions. It is opened from Experiences & Packages; the booking tab stays on the
 * right edge of the screen. The text is the mockup's; the photos and colours are the site's own.
 */
export function CasaNizucGkdePage() {
  const page = CASA_NIZUC_GKDE_PAGE;

  return (
    <>
      <CasaNizucHero
        image={AllImages.casaNizucGkdeHero}
        kicker={page.eyebrow}
        title={page.title}
        subtitle={page.lead}
        actions={
          // Client 2026-12-07: this hero button does nothing for now and the "From $200 per adult, per day" line under it is gone.
          GKDE_HERO_BUTTON_LIVE ? (
            <Link className="dcv-btn" href={GKDE_INQUIRE_HREF}>
              {page.cta}
            </Link>
          ) : (
            <button type="button" className="dcv-btn">
              {page.cta}
            </button>
          )
        }
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />
      <CasaNizucBookFloat href={GKDE_INQUIRE_HREF} label="Book your GKDE" />

      {/* What's included */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner dcv-lp-center">
          {/* The small "WHAT'S INCLUDED" label above the heading was removed (client 2026-12-07); page.includedEyebrow stays in the data. */}
          <h2 className="dcv-lp-title" style={{ marginBottom: 44 }}>
            {page.includedTitle}
          </h2>
          <div className="dcv-lp-incgrid">
            {page.included.map((item) => (
              <article key={item.title} className="dcv-lp-inc">
                <div className="dcv-lp-mealphoto">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 900px) 100vw, 25vw" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.link && (
                  <Link className="dcv-link" href={`${CASA_NIZUC_HREF}/shabbat`}>
                    {item.link} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* "Discover Our Culinary Collection" (page.collection, the three restaurant cards) was removed at the client's request (2026-12-07); its data stays in the data file. */}

      {/* Pricing */}
      <section id="pricing" className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-center">
          {/* The small "DAILY PACKAGE" label above the heading was removed (client 2026-12-07); page.pricingEyebrow stays in the data. */}
          <h2 className="dcv-lp-title">{page.pricingTitle}</h2>
          <div className="dcv-lp-prices dcv-lp-prices--3">
            {page.prices.map((rate) => (
              <div key={rate.label} className="dcv-lp-price">
                <p className="dcv-lp-eyebrow">{rate.label}</p>
                <b>{rate.price}</b>
                <span>{rate.unit}</span>
              </div>
            ))}
          </div>
          <Link className="dcv-btn" href={GKDE_INQUIRE_HREF}>
            {page.pricingCta}
          </Link>
          <p className="dcv-lp-sub" style={{ marginTop: 20 }}>
            {page.pricingNote}
          </p>
        </div>
      </section>

      {/* "How to Book" (page.steps, the Reserve Your Stay / Reserve Your GKDE cards) was removed at the client's request (2026-12-07); its data stays in the data file. */}

      <CasaNizucKashrutBand />
      <CasaNizucFaq items={page.faq} />

      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={`${CASA_NIZUC_HREF}/experiences`}>
          ← Back to Experiences &amp; Packages
        </Link>
      </p>
    </>
  );
}
