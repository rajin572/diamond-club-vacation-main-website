import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_RESORT_PAGE, CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { CasaNizucBookFloat, CasaNizucFaq, CasaNizucPhotoCard } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { CasaNizucOuSupervision } from "./CasaNizucOuSupervision";
import { CasaNizucShabbatIcon } from "./CasaNizucShabbatIcons";
import { CasaNizucShabbatTimes } from "./CasaNizucShabbatTimes";
import { restaurantHref } from "./casaNizucDining";
import { CASA_NIZUC_SUB_NAV, SHABBAT_INQUIRE_HREF } from "./casaNizucNav";

/** The soft opening banner and struck-through prices. The offer is valid through January 25, 2027: set to false after that. */
const SHOW_SOFT_OPENING_SPECIAL = true;

/** The button under the prices does nothing for now (client 2026-12-08); set to true to open the Shabbat inquiry again. */
const SHABBAT_PRICING_BUTTON_LIVE = false;

/**
 * Shabbat Experience page, as in the client's mockup (2026-11-29): the meals, the six steps of the weekend as a three-column grid, Shabbat-ready by
 * design, the synagogue, the package prices, Motzei Shabbat and the questions. The booking tab stays on the right edge of the screen.
 * The text is the mockup's; the photos and colours are the site's own.
 */
export function CasaNizucShabbatPage() {
  const page = CASA_NIZUC_SHABBAT_PAGE;
  // Seudah Shlishit (the Grab & Go box from Noam Coffee Shop) is the last card of the meal grid, beside Shabbat Lunch (client 2026-12-07).
  const meals = page.meals;

  return (
    <>
      <CasaNizucHero
        image={CASA_NIZUC_PAGE.shabbat.image}
        kicker={page.eyebrow}
        title={page.title}
        subtitle={page.lead}
        actions={
          <Link className="dcv-btn" href={SHABBAT_INQUIRE_HREF}>
            {page.cta}
          </Link>
        }
        note={page.note}
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />
      <CasaNizucBookFloat href={SHABBAT_INQUIRE_HREF} label="Book your Shabbat package" />

      {/* Introduction (client 2026-12-07) */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner dcv-lp-intro">
          <p className="dcv-lp-eyebrow">{page.eyebrow}</p>
          {/* One line on every screen (client 2026-12-07): the size follows the width instead of the words wrapping */}
          <h2 className="dcv-lp-title" style={{ whiteSpace: "nowrap", fontSize: "min(40px, calc((100vw - 84px) / 19.5))" }}>
            {page.intro.title}
          </h2>
          <p className="dcv-lp-body">{page.intro.text}</p>
          <CasaNizucOuSupervision lines={page.intro.closing} />
        </div>
      </section>

      {/* Your Shabbat at Casa Nizuc: the six moments of the weekend, three to a row. Sits between the introduction and the dining meals (client 2026-12-07) */}
      <section className="dcv-lp-band dcv-lp-band--ivory">
        <div className="dcv-lp-inner dcv-lp-center">
          <h2 className="dcv-lp-title">{page.timelineTitle}</h2>
          <ol className="dcv-lp-weekend">
            {page.timeline.map((step) => (
              <li key={step.title}>
                <span className="dcv-lp-weekend-icon">
                  <CasaNizucShabbatIcon name={step.icon} />
                </span>
                <small>{step.when}</small>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The Shabbat meals, grouped by time */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner">
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <h2 className="dcv-lp-title">{page.mealsTitle}</h2>
          </div>
          <div className="dcv-lp-mealgrid">
            {meals.map((meal) => (
              <article key={meal.title} className="dcv-lp-mealcard">
                <div className="dcv-lp-mealphoto">
                  <Image src={meal.image} alt={meal.title} fill sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <small>{meal.when}</small>
                <h3>{meal.title}</h3>
                <p>{meal.text}</p>
                {meal.link && (
                  <Link className="dcv-link" href={restaurantHref(meal.link)} style={{ display: "inline-block", margin: "14px 12px 0" }}>
                    {page.noamLink} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* This week's Shabbos times, live from Hebcal, on the left and the On Site Shul box on the right (client 2026-12-07) */}
      <CasaNizucShabbatTimes
        aside={
          <CasaNizucPhotoCard
            image={CASA_NIZUC_RESORT_PAGE.shul.image}
            title={CASA_NIZUC_RESORT_PAGE.shul.title}
            text={CASA_NIZUC_RESORT_PAGE.shul.text}
          />
        }
      />

      {/* "Shabbat-Ready by Design" (page.ready, CasaNizucTiles) was removed at the client's request (2026-12-07); its text stays in the data file. */}

      {/* "Our On-Site Synagogue" (page.synagogue) was removed at the client's request (2026-12-07): the On Site Shul box beside the times replaces it. Its text stays in the data file. */}

      {/* Pricing */}
      <section id="pricing" className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.pricingEyebrow}</p>
          <h2 className="dcv-lp-title">{page.pricingTitle}</h2>
          {SHOW_SOFT_OPENING_SPECIAL && (
            <div className="dcv-lp-offer">
              <div>
                <p className="dcv-lp-eyebrow">{page.softOpening.eyebrow}</p>
                <h3>{page.softOpening.title}</h3>
                <p>{page.softOpening.note}</p>
              </div>
              <div className="dcv-lp-offer-badge" aria-hidden="true">
                <b>{page.softOpening.badge}</b>
                <span>{page.softOpening.badgeLabel}</span>
              </div>
            </div>
          )}
          <div className="dcv-lp-prices dcv-lp-prices--3">
            {page.prices.map((rate) => (
              <div key={rate.label} className="dcv-lp-price">
                <p className="dcv-lp-eyebrow">{rate.label}</p>
                {SHOW_SOFT_OPENING_SPECIAL && <s className="dcv-lp-was">{rate.was}</s>}
                <b>{rate.price}</b>
                <span>{rate.unit}</span>
              </div>
            ))}
          </div>
          {SHABBAT_PRICING_BUTTON_LIVE ? (
            <Link className="dcv-btn" href={SHABBAT_INQUIRE_HREF}>
              {page.pricingCta}
            </Link>
          ) : (
            <button type="button" className="dcv-btn">
              {page.pricingCta}
            </button>
          )}
          {page.pricingNotes.map((note) => (
            <p key={note} className="dcv-lp-sub" style={{ marginTop: 18 }}>
              {note}
            </p>
          ))}
        </div>
      </section>

      {/* Motzei Shabbat */}
      <section className="dcv-lp-band dcv-lp-band--dark">
        <div className="dcv-lp-inner dcv-lp-row">
          <div>
            <p className="dcv-lp-eyebrow">{page.motzei.eyebrow}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.motzei.title}
            </h2>
            <p className="dcv-lp-body">{page.motzei.text}</p>
            <Link className="dcv-btn" href={restaurantHref("mayim")} style={{ marginTop: 12 }}>
              {page.motzei.cta} →
            </Link>
            <p className="dcv-lp-fine" style={{ marginTop: 18 }}>
              {page.motzei.note}
            </p>
          </div>
          <div className="dcv-lp-photo">
            <Image src={page.motzei.image} alt={page.motzei.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <CasaNizucFaq items={page.faq} />

      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={CASA_NIZUC_HREF}>
          ← Back to Casa Nizuc
        </Link>
      </p>
    </>
  );
}
