import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_GKDE_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { AllImages } from "../../../public/images/AllImages";
import { CasaNizucBookFloat, CasaNizucFaq, CasaNizucKashrutBand } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { getDiningVenueByName, restaurantHref } from "./casaNizucDining";
import { BOOK_STAY_HREF, CASA_NIZUC_SUB_NAV, GKDE_INQUIRE_HREF } from "./casaNizucNav";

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
        image={AllImages.casaNizucTowerNight}
        kicker={page.eyebrow}
        title={page.title}
        subtitle={page.lead}
        actions={
          <Link className="dcv-btn" href={GKDE_INQUIRE_HREF}>
            {page.cta}
          </Link>
        }
        note={
          <>
            From <b>$200</b> per adult, per day
          </>
        }
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />
      <CasaNizucBookFloat href={GKDE_INQUIRE_HREF} label="Book your GKDE" />

      {/* What's included */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.includedEyebrow}</p>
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

      {/* Culinary collection */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">Your restaurants</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 44 }}>
            {page.collectionTitle}
          </h2>
          <div className="dcv-grid3">
            {page.collection.map((venue) => {
              const found = getDiningVenueByName(venue.name);
              return (
                <article key={venue.name} className="dcv-card">
                  <Image src={venue.image} alt={venue.name} sizes="(max-width: 900px) 100vw, 33vw" />
                  <div className="dcv-body">
                    <h3>{venue.name}</h3>
                    <p>{venue.kind}</p>
                    {found && (
                      <Link className="dcv-link" href={restaurantHref(found.slug)}>
                        Explore restaurant →
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="dcv-lp-note" style={{ marginTop: 30 }}>
            {page.collectionNote}
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.pricingEyebrow}</p>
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

      {/* How to book */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.bookEyebrow}</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 40 }}>
            {page.bookTitle}
          </h2>
          <div className="dcv-lp-stepsgrid">
            {page.steps.map((step, index) => (
              <div key={step.title} className="dcv-lp-stepcard">
                <em>{step.n}</em>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {index === 0 ? (
                  <a className="dcv-btn" href={BOOK_STAY_HREF} target="_blank" rel="noopener noreferrer">
                    {step.cta} ↗
                  </a>
                ) : (
                  <Link className="dcv-btn" href={GKDE_INQUIRE_HREF}>
                    {step.cta} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CasaNizucKashrutBand title={page.kashrut.title} line={page.kashrut.line} />
      <CasaNizucFaq items={page.faq} />

      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={`${CASA_NIZUC_HREF}/experiences`}>
          ← Back to Experiences &amp; Packages
        </Link>
      </p>
    </>
  );
}
