import Image from "next/image";
import Link from "next/link";
import { SubNav } from "@/components/shared/design";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { CasaNizucBookFloat, CasaNizucFaq, CasaNizucTiles } from "./CasaNizucBlocks";
import { CasaNizucHero } from "./CasaNizucHero";
import { CasaNizucShabbatIcon } from "./CasaNizucShabbatIcons";
import { CasaNizucShabbatTimes } from "./CasaNizucShabbatTimes";
import { restaurantHref } from "./casaNizucDining";
import { CASA_NIZUC_SUB_NAV, SHABBAT_INQUIRE_HREF } from "./casaNizucNav";

/**
 * Shabbat Experience page, as in the client's mockup (2026-11-29): the meals, the six steps of the weekend as a three-column grid, Shabbat-ready by
 * design, the synagogue, the package prices, Motzei Shabbat and the questions. The booking tab stays on the right edge of the screen.
 * The text is the mockup's; the photos and colours are the site's own.
 */
export function CasaNizucShabbatPage() {
  const page = CASA_NIZUC_SHABBAT_PAGE;
  // Seudah Shlishit is a Grab & Go box from Noam Coffee Shop, so it gets its own section below the four sit-down meals.
  const seudah = page.meals[page.meals.length - 1];
  const meals = page.meals.slice(0, -1);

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

      {/* The Shabbat meals, grouped by time */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner">
          <div className="dcv-lp-center" style={{ marginBottom: 44 }}>
            <p className="dcv-lp-eyebrow">{page.eyebrow}</p>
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Seudah Shlishit: its own section */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-row">
          <div className="dcv-lp-photo">
            <Image src={seudah.image} alt={seudah.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div>
            <p className="dcv-lp-eyebrow">{seudah.when}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {seudah.title}
            </h2>
            <p className="dcv-lp-body">{seudah.text}</p>
            <Link className="dcv-link" href={restaurantHref("noam")}>
              {page.noamLink} →
            </Link>
          </div>
        </div>
      </section>

      {/* This week's Shabbos times, live from Hebcal */}
      <CasaNizucShabbatTimes />

      {/* Your Shabbat at Casa Nizuc: the six moments of the weekend, three to a row */}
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

      {/* Shabbat-ready by design */}
      <section className="dcv-lp-band dcv-lp-band--white">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{page.readyEyebrow}</p>
          <h2 className="dcv-lp-title" style={{ marginBottom: 44 }}>
            {page.readyTitle}
          </h2>
          <CasaNizucTiles items={page.ready} />
        </div>
      </section>

      {/* Synagogue */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-row">
          <div className="dcv-lp-photo">
            <Image src={page.synagogue.image} alt={page.synagogue.title} fill sizes="(max-width: 1000px) 100vw, 50vw" />
          </div>
          <div>
            <p className="dcv-lp-eyebrow">{page.synagogue.eyebrow}</p>
            <h2 className="dcv-lp-title" style={{ marginBottom: 22 }}>
              {page.synagogue.title}
            </h2>
            <p className="dcv-lp-body">{page.synagogue.text}</p>
            <p className="dcv-lp-body">{page.synagogue.text2}</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="dcv-lp-band dcv-lp-band--white">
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
          <Link className="dcv-btn" href={SHABBAT_INQUIRE_HREF}>
            {page.pricingCta}
          </Link>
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
