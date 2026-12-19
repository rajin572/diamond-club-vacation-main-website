import Link from "next/link";
import { TERMS_FOOTER_HREF } from "@/lib/routes";
import FooterCasaNizucMark from "./FooterCasaNizucMark";
import FooterAboutLink from "./FooterAboutLink";
import FooterContactLink from "./FooterContactLink";
import FooterSocial from "./FooterSocial";
import { FOOTER_BLURB, FOOTER_COLUMNS } from "./nav.data";
import TermsFooterLink from "./TermsFooterLink";

/** Four-column dark footer with the rounded top (client design: `footer`). */
export function Footer() {
  return (
    <footer className="dcv-footer">
      <div className="dcv-footer-inner">
        <div>
          <div className="dcv-footer-brand">
            {/* Casa Nizuc pages: the seal on the left, the name and the line under it in one straight column on its right */}
            <FooterCasaNizucMark />
            <div className="dcv-footer-brandtext">
              <Link className="dcv-logo" data-hide-on="guettaway" href="/" aria-label="Diamond Club Vacations home">
                DIAMOND CLUB<small>VACATIONS</small>
              </Link>
              {/* guettaways.com: "GUETTAWAY / A DIAMOND CLUB PRODUCTION", like the header but in white (shown by CSS, see design.css). */}
              <Link className="dcv-logo dcv-logo--guettaway" href="/" aria-label="Diamond Club Production, Guettaway home">
                GUETTAWAY<small>A DIAMOND CLUB PRODUCTION</small>
              </Link>
              <p>{FOOTER_BLURB}</p>
            </div>
          </div>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} data-hide-on={column.hiddenOn?.join(" ")}>
            <h4>{column.title}</h4>
            {column.links.map((link) => (
              link.href === TERMS_FOOTER_HREF ? (
                <TermsFooterLink key={`${column.title}-${link.label}`} label={link.label} />
              ) : link.onlyOnGuettaway ? (
                <span key={`${column.title}-${link.label}-${link.href}`} className="dcv-only-guettaway dcv-only-guettaway--block">
                  <Link href={link.href}>{link.label}</Link>
                </span>
              ) : link.href === "/contact" && link.label === "Contact" ? (
                <FooterContactLink key={`${column.title}-${link.label}`} label={link.label} hiddenOn={link.hiddenOn?.join(" ")} />
              ) : link.href === "/about" ? (
                <FooterAboutLink key={`${column.title}-${link.label}`} label={link.label} hiddenOn={link.hiddenOn?.join(" ")} />
              ) : (
                <Link key={`${column.title}-${link.label}-${link.href}`} href={link.href} data-hide-on={link.hiddenOn?.join(" ")}>
                  {link.label}
                </Link>
              )
            ))}
          </div>
        ))}
        {/* WhatsApp and Instagram as round icons on the right: Diamond Club's, or Guettaway's on its pages and domain. */}
        <FooterSocial />
      </div>
    </footer>
  );
}

export default Footer;
