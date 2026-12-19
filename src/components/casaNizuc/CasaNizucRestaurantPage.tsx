import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { PhotoGallery, SubNav } from "@/components/shared/design";
import { CASA_NIZUC_MENUS } from "@/data/pages/casa-nizuc-menus.data";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { CasaNizucReservationForm } from "./CasaNizucReservationForm";
import { getMealsForVenue, type DiningVenue } from "./casaNizucDining";
import { CasaNizucHero } from "./CasaNizucHero";
import { CasaNizucMenuButton } from "./CasaNizucMenuModal";
import { CasaNizucOuSupervision, SHOW_OU_SUPERVISION } from "./CasaNizucOuSupervision";
import { CASA_NIZUC_CONTACT_HREF, CASA_NIZUC_SUB_NAV } from "./casaNizucNav";

/** Client 2026-12-07: the reservation form came off the restaurant pages (text centred). Set to true to bring it back. */
const SHOW_RESERVATION_FORM = false;

/**
 * One restaurant's own page, built from the client's "CASA NIZUC DINING PAGE" brief (2026-11-15, Section 4): hero banner, introduction,
 * photo gallery, menus, hours of operation, kosher classification, reservations, location and additional information.
 */
export function CasaNizucRestaurantPage({ venue }: { venue: DiningVenue }) {
  const meals = getMealsForVenue(venue.name);
  const ofek = venue.slug === "ofek" ? CASA_NIZUC_PAGE.gkde.ofek : null;
  // A restaurant with its menu on the site opens it in a pop-up with tabs (client 2026-12-10); the others keep the plain menu section.
  const menu = CASA_NIZUC_MENUS[venue.slug];

  return (
    <>
      <CasaNizucHero
        image={venue.image}
        kicker={`Casa Nizuc · ${venue.concept}`}
        title={venue.title}
        subtitle={venue.tagline}
        actions={
          <>
            {venue.reservations ? (
              SHOW_RESERVATION_FORM ? (
                <a className="dcv-btn" href="#reserve">
                  Book your table
                </a>
              ) : venue.reservationUrl ? (
                <a className="dcv-btn" href={venue.reservationUrl} target="_blank" rel="noopener noreferrer">
                  Book your table
                </a>
              ) : (
                <Link className="dcv-btn" href={CASA_NIZUC_CONTACT_HREF}>
                  Book your table
                </Link>
              )
            ) : (
              <a className="dcv-btn" href="#hours">
                Hours &amp; location
              </a>
            )}
            {menu ? (
              <CasaNizucMenuButton menu={menu} className="dcv-btn dcv-btn--light" showSupervision={SHOW_OU_SUPERVISION}>
                View menu
              </CasaNizucMenuButton>
            ) : (
              <a className="dcv-btn dcv-btn--light" href="#menus">
                View menu
              </a>
            )}
          </>
        }
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />

      {/* Introduction: centered, one under the other, no kosher badge (client 2026-12-07). */}
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">{venue.concept}</p>
          <h2 className="dcv-lp-title">{venue.tagline}</h2>
          <p className="dcv-lp-body" style={{ maxWidth: 760, margin: "24px auto 0" }}>
            {venue.text}
          </p>
        </div>
      </section>

      {/* Ofek: the rooftop's story and highlights (client's Ofek page) */}
      {ofek && (
        <section className="dcv-lp-band dcv-lp-band--white" style={{ paddingTop: 24 }}>
          <div className="dcv-lp-inner dcv-lp-center">
            <p className="dcv-lp-eyebrow">Adults-only rooftop</p>
            <h2 className="dcv-lp-title">{ofek.heading}</h2>
            <p className="dcv-lp-body" style={{ fontWeight: 600, maxWidth: 820, margin: "18px auto 16px" }}>
              {ofek.lead}
            </p>
            <p className="dcv-lp-body" style={{ maxWidth: 820, margin: "0 auto 16px" }}>
              {ofek.text}
            </p>
            <h3 className="dcv-lp-title" style={{ fontSize: "clamp(26px, 3vw, 36px)", margin: "40px 0 24px" }}>
              Rooftop Highlights
            </h3>
            <div className="dcv-lp-cards3">
              {ofek.points.map((point) => {
                const at = point.indexOf(": ");
                const background = ofek.pointImages[ofek.points.indexOf(point)];
                return (
                  <div key={point} className={background ? "dcv-lp-card dcv-lp-card--photo" : "dcv-lp-card"}>
                    {background && <Image src={background} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />}
                    <p className="dcv-lp-eyebrow">Rooftop experience</p>
                    <h3>{at < 0 ? point : point.slice(0, at)}</h3>
                    {at >= 0 && <p>{point.slice(at + 2)}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Photo gallery: centered heading, no "Photo gallery" label (client 2026-12-07) */}
      <section className="dcv-lp-band dcv-lp-band--white" style={{ paddingTop: 40 }}>
        <div className="dcv-lp-inner">
          <h2 className="dcv-lp-title" style={{ marginBottom: 64, textAlign: "center" }}>
            {venue.title}
          </h2>
          {venue.gallery.length >= 3 ? (
            <PhotoGallery images={venue.gallery} alt={`${venue.title} at Casa Nizuc`} />
          ) : (
            <div className={`dcv-lp-gallery dcv-lp-gallery--${venue.gallery.length}`}>
              {venue.gallery.map((image, index) => (
                <div key={index}>
                  <Image src={image} alt={`${venue.title} at Casa Nizuc`} fill sizes="(max-width: 600px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Menus: centered; the "Menus" label and the "will be posted here" text were removed (client 2026-12-07). The menu PDF button returns when venue.menuUrl is set. */}
      <section id="menus" className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-center">
          <h2 className="dcv-lp-title">The {venue.name} menu</h2>
          {menu && (
            <div style={{ marginTop: 24 }}>
              <CasaNizucMenuButton menu={menu} showSupervision={SHOW_OU_SUPERVISION}>
                View menu
              </CasaNizucMenuButton>
            </div>
          )}
          {!menu && venue.menuUrl && (
            <div style={{ maxWidth: 760, margin: "24px auto 0" }}>
              <p className="dcv-lp-body">View the menu online or download it as a PDF.</p>
              <a className="dcv-btn" href={venue.menuUrl} target="_blank" rel="noopener noreferrer">
                View menu
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Hours, kosher classification and location */}
      <section id="hours" className="dcv-lp-band">
        <div className="dcv-lp-inner dcv-lp-cards3">
          <div className="dcv-lp-card">
            <span className="dcv-cn-icon">
              <Clock size={22} aria-hidden="true" />
            </span>
            <h3>Hours of operation</h3>
            {meals.length > 0 ? (
              <ul className="dcv-lp-hours">
                {meals.map((meal) => (
                  <li key={meal.meal}>
                    <strong>{meal.meal}</strong>
                    {meal.hours ? <span> · {meal.hours}</span> : <small>{meal.what}</small>}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Hours of operation will be added once confirmed.</p>
            )}
          </div>
          <div className="dcv-lp-card">
            <span className="dcv-cn-icon">
              <ShieldCheck size={22} aria-hidden="true" />
            </span>
            <h3>Kosher classification</h3>
            <p>{venue.kosherInfo}</p>
          </div>
          <div className="dcv-lp-card">
            <span className="dcv-cn-icon">
              <MapPin size={22} aria-hidden="true" />
            </span>
            <h3>Location</h3>
            <p>{venue.location}</p>
          </div>
        </div>
      </section>

      {/* Reservations */}
      {venue.reservations && (
        <section id="reserve" className="dcv-lp-band dcv-lp-band--white">
          <div className={`dcv-lp-inner ${SHOW_RESERVATION_FORM ? "dcv-lp-split" : "dcv-lp-center"}`}>
            <div>
              <p className="dcv-lp-eyebrow">Reservations</p>
              <h2 className="dcv-lp-title">Book your table at {venue.name}</h2>
              <p className="dcv-lp-body" style={{ marginTop: 22 }}>
                Choose your date, time and number of guests, add any special requests, and our team will confirm your table by email.
              </p>
              {/* "Book your stay" became "Book your table" and the "hotel accommodations are separate" line was removed (client 2026-12-07) */}
              {!SHOW_RESERVATION_FORM &&
                (venue.reservationUrl ? (
                  <a className="dcv-btn" href={venue.reservationUrl} target="_blank" rel="noopener noreferrer">
                    Book your table
                  </a>
                ) : (
                  /* No reservation platform link from the client yet: goes to the Casa Nizuc contact page until `reservationUrl` is set */
                  <Link className="dcv-btn" href={CASA_NIZUC_CONTACT_HREF}>
                    Book your table
                  </Link>
                ))}
              {SHOW_RESERVATION_FORM && !venue.reservationUrl && (
                <a className="dcv-btn dcv-btn--ghost" href="#reserve-form">
                  Book your table
                </a>
              )}
            </div>
            {SHOW_RESERVATION_FORM && (
              <div id="reserve-form">
                {venue.reservationUrl ? (
                  <a className="dcv-btn" href={venue.reservationUrl} target="_blank" rel="noopener noreferrer">
                    Book your table
                  </a>
                ) : (
                  <CasaNizucReservationForm restaurant={venue.title} />
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Additional information: centered; the list is centered as one block so the dots stay lined up (client 2026-12-07) */}
      <section className="dcv-lp-band dcv-lp-band--cream">
        <div className="dcv-lp-inner dcv-lp-center">
          <p className="dcv-lp-eyebrow">Additional information</p>
          <h2 className="dcv-lp-title">Good to know</h2>
          <ul className="dcv-cn-bullets" style={{ display: "inline-grid", textAlign: "left", marginTop: 24 }}>
            {venue.info.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* "More to explore" (the other restaurants' pills) was replaced by the OU supervision line, which opens the OU pop-up (client 2026-12-07) */}
      {SHOW_OU_SUPERVISION && (
        <section className="dcv-lp-band dcv-lp-band--white dcv-lp-band--tight">
          <div className="dcv-lp-inner dcv-lp-intro">
            <CasaNizucOuSupervision lines={CASA_NIZUC_PAGE.dining.introClosing} />
          </div>
        </section>
      )}
      <p style={{ textAlign: "center", margin: "18px 0 28px" }}>
        <Link className="dcv-link" href={`${CASA_NIZUC_HREF}/dining`}>
          ← All dining
        </Link>
      </p>
    </>
  );
}
