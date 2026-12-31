"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV } from "./nav.data";
import { MobileMenu } from "./MobileMenu";
import { getExperiencesHref, getInquireContext } from "@/lib/inquire-context";
import { NavLinkItem } from "./NavLinkItem";
import { isGuettawayPage, isInquirePath, isLoginPath } from "./guettaway-page";
import { DASHBOARD_HREF, hasSignedInCookie, isDashboardPath } from "@/lib/member-area";
import { CASA_NIZUC_HREF, GUETTAWAY_LOGIN_HREF, LOGIN_HREF, inquireHref } from "@/lib/routes";
import { BOOK_STAY_HREF, CASA_NIZUC_ABOUT_HREF, CASA_NIZUC_NEWS_HREF } from "../casaNizuc/casaNizucNav";
import { MAIN_SITE_URL } from "@/lib/site-hosts";
import { AllImages } from "../../../public/images/AllImages";

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/** Round seal badge + vertical divider + DIAMOND CLUB / VACATIONS (client design). */
function DiamondClubBrand() {
  return (
    <>
      <Image src={AllImages.logo} alt="Diamond Club Vacations" width={54} height={54} priority className="dcv-brand-badge" />
      <span className="dcv-brand-divider" aria-hidden="true" />
      <div className="dcv-brand-text">
        <span className="dcv-brand-title">DIAMOND CLUB</span>
        <span className="dcv-brand-sub">VACATIONS</span>
      </div>
    </>
  );
}

/** Casa Nizuc pages (client 2026-11-15): the Casa Nizuc logo replaces the Diamond Club seal, and the Marriott Bonvoy logo replaces the DIAMOND CLUB / VACATIONS text. */
function CasaNizucBrand() {
  return (
    <>
      <Image src={AllImages.casaNizucLogo} alt="Casa Nizuc Resort & Spa" width={56} height={55} priority className="dcv-brand-casa" />
      <span className="dcv-brand-divider" aria-hidden="true" />
      <Image src={AllImages.marriottBonvoyLogo} alt="Marriott Bonvoy" width={104} height={31} priority className="dcv-brand-bonvoy" />
    </>
  );
}

/** Announcement bar + sticky header with the brand mark and the context-aware action button (the Brochure buttons live on the program pages). */
export function Navbar() {
  const pathname = usePathname();
  // Read the query string without useSearchParams, which would force a Suspense boundary around the whole header.
  const search = useSyncExternalStore(subscribeToLocation, () => window.location.search, () => "");
  // Read again at every render: a login or logout always opens another page.
  const isSignedIn = useSyncExternalStore(subscribeToLocation, hasSignedInCookie, () => false);

  // Inquire inside a program or one of its hotels (locked to that program, and hotel when there is one);
  // "Book Your Stay" on regular Casa Nizuc (/casa-nizuc and /casa-nizuc/[section]), which opens Casa Nizuc on Marriott in a new tab (client 2026-11-29); Contact elsewhere.
  const isCasaNizuc = pathname === "/casa-nizuc" || pathname === "/casa-nizuc/" || (pathname ? pathname.startsWith("/casa-nizuc/") : false);
  // Weddings & Events shows the same Casa Nizuc logo block as the Casa Nizuc pages (client 2026-12-07); its menu and buttons stay as they are.
  const showCasaNizucBrand = isCasaNizuc || pathname === "/weddings-events";
  const inquiry = getInquireContext(pathname, search);
  const actionLabel = isCasaNizuc ? "BOOK YOUR STAY" : inquiry ? "INQUIRE" : "CONTACT";
  const actionHref = isCasaNizuc
    ? BOOK_STAY_HREF
    : inquiry
      ? inquireHref({ destination: inquiry.programId, resort: inquiry.resortId })
      : "/contact";
  // On the Inquire or Request a Quote page itself there is no action button (client 2026-10-22).
  // "About" always leads to the main About page (/about) per client specification.
  // "Experiences" shows the experiences of the hotel the visitor is in, or the main Experiences page elsewhere.
  const experiencesHref = getExperiencesHref(pathname, search);
  // On the Casa Nizuc pages (client 2026-11-30) there is no "Experiences" link, and "About" is "About Casa Nizuc", the About page of Casa Nizuc.
  const navLinks = PRIMARY_NAV.filter((link) => !(isCasaNizuc && link.href === "/experiences")).map((link) =>
    link.href === "/experiences" ? { ...link, href: experiencesHref } : link.href === "/about" && isCasaNizuc ? { ...link, label: "About Casa Nizuc", href: CASA_NIZUC_ABOUT_HREF } : link
  );
  // The News Feed link of the Casa Nizuc pages (client 2026-12-23) sits right after "About Casa Nizuc", before the "Book Your Stay" button.
  if (isCasaNizuc) {
    const aboutAt = navLinks.findIndex((link) => link.href === CASA_NIZUC_ABOUT_HREF);
    navLinks.splice(aboutAt < 0 ? navLinks.length : aboutAt + 1, 0, { label: "News Feed", href: CASA_NIZUC_NEWS_HREF, hiddenOn: ["guettaway"] });
  }
  const onInquirePage = isInquirePath(pathname);
  const onLoginPage = isLoginPath(pathname);
  // Guettaway pages (its own domain, or the program and its hotels on the other sites) swap the main brand for the Guettaway one (client 2026-10-26).
  const onGuettawayPage = isGuettawayPage(pathname, search);
  // Login button after Inquire (client 2026-10-29): it opens the login page with the brand of the site the visitor is on.
  // For a signed-in member it is "MY ACCOUNT", on every page.
  const login = isSignedIn || isDashboardPath(pathname)
    ? { label: "MY ACCOUNT", href: DASHBOARD_HREF }
    : { label: "LOGIN", href: onGuettawayPage ? GUETTAWAY_LOGIN_HREF : LOGIN_HREF };

  return (
    <>
      <div className="dcv-top">LUXURY KOSHER HOSPITALITY · WORLDWIDE</div>
      <header className="dcv-header">
        <div className="dcv-nav">
          {/* Left side brand. Each site shows its own block (CSS, keyed on <html data-site>, see lib/site-hosts), so the right one is there before React loads.
              On the Casa Nizuc pages the logo stays on Casa Nizuc (client 2026-11-29): it opens /casa-nizuc, not the main page. */}
          {!onGuettawayPage && (
            <Link
              className="dcv-brand"
              data-hide-on="passover guettaway"
              href={showCasaNizucBrand ? CASA_NIZUC_HREF : "/"}
              aria-label={showCasaNizucBrand ? "Casa Nizuc by Marriott Bonvoy home" : "Diamond Club Vacations home"}
            >
              {showCasaNizucBrand ? <CasaNizucBrand /> : <DiamondClubBrand />}
            </Link>
          )}

          {/* dcpassovervacations.com only: the logo and the name open the main site in a new tab (client 2026-10-25). */}
          {!onGuettawayPage && (
            <a
              className="dcv-brand dcv-brand--passover"
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Diamond Club Vacations home (opens in a new tab)"
            >
              <DiamondClubBrand />
            </a>
          )}

          {/* Guettaway: the Guettaway logo replaces the Diamond Club seal, next to the "GUETTAWAY" wordmark and "A DIAMOND CLUB PRODUCTION" (client 2026-10-26; the logo in the hero stays; no side lines around the tagline).
              Shown by CSS on guettaways.com (see design.css), and by `--on` on the Guettaway program's pages of the other sites. "/" leads to the Guettaway page there (client 2026-10-25). */}
          <Link
            className={`dcv-brand dcv-brand--guettaway${onGuettawayPage ? " dcv-brand--on" : ""}`}
            href="/"
            aria-label="Diamond Club Production, Guettaway home"
          >
            <Image src={AllImages.guettawayLogo} alt="Guettaway" width={42} height={52} priority className="dcv-brand-seal" />
            <span className="dcv-brand-divider" aria-hidden="true" />
            <div className="dcv-brand-text">
              <span className="dcv-brand-title">GUETTAWAY</span>
              <span className="dcv-brand-sub">A DIAMOND CLUB PRODUCTION</span>
            </div>
          </Link>

          <nav className="dcv-navlinks" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLinkItem key={`${link.label}-${link.href}`} link={link} />
            ))}

            {/* Inquire inside a program / hotel; Contact on all other pages */}
            {!onInquirePage &&
              (isCasaNizuc ? (
                <a className="dcv-btn" href={actionHref} target="_blank" rel="noopener noreferrer" aria-label={`${actionLabel} on Marriott (opens in a new tab)`}>
                  {actionLabel}
                </a>
              ) : (
                <Link className="dcv-btn" href={actionHref}>
                  {actionLabel}
                </Link>
              ))}
            {!onLoginPage && (
              <Link className="dcv-btn dcv-btn--ghost" href={login.href}>
                {login.label}
              </Link>
            )}
          </nav>

          <MobileMenu
            links={navLinks}
            inquire={{ label: actionLabel, href: actionHref, external: isCasaNizuc }}
            isPassoverPage={Boolean(inquiry)}
            hideAction={onInquirePage}
            login={onLoginPage ? undefined : login}
          />
        </div>
      </header>
    </>
  );
}

export default Navbar;
