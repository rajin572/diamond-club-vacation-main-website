import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpDown,
  BedDouble,
  CircleDot,
  Droplets,
  Dumbbell,
  Flame,
  KeyRound,
  Lamp,
  MapPin,
  ShoppingBag,
  Trophy,
  Users,
} from "lucide-react";
import type { DesignImage } from "@/components/shared/design";
import { AllImages } from "../../../public/images/AllImages";
import { EXPERIENCE_BOOKING_LIVE } from "./casaNizucNav";
import { SHOW_SOFT_OPENING_SPECIAL } from "./casaNizucOffer";

const ICONS: Record<string, ReactNode> = {
  key: <KeyRound size={26} aria-hidden="true" />,
  flame: <Flame size={26} aria-hidden="true" />,
  elevator: <ArrowUpDown size={26} aria-hidden="true" />,
  bed: <BedDouble size={26} aria-hidden="true" />,
  lamp: <Lamp size={26} aria-hidden="true" />,
  droplets: <Droplets size={26} aria-hidden="true" />,
  pin: <MapPin size={26} aria-hidden="true" />,
  bag: <ShoppingBag size={26} aria-hidden="true" />,
  dumbbell: <Dumbbell size={26} aria-hidden="true" />,
  trophy: <Trophy size={26} aria-hidden="true" />,
  users: <Users size={26} aria-hidden="true" />,
  ball: <CircleDot size={26} aria-hidden="true" />,
};

export function CasaNizucIcon({ name }: { name: string }) {
  return <span className="dcv-lp-icon">{ICONS[name]}</span>;
}

/** A row of icon tiles (Shabbat-ready by design, sports and fitness). */
export function CasaNizucTiles({ items }: { items: { title: string; text?: string; icon: string }[] }) {
  return (
    <div className="dcv-lp-tiles">
      {items.map((item) => (
        <div key={item.title} className="dcv-lp-tile">
          <CasaNizucIcon name={item.icon} />
          <h3>{item.title}</h3>
          {item.text && <p>{item.text}</p>}
        </div>
      ))}
    </div>
  );
}

/** Question list; each question opens its answer (no script: a native details element). */
export function CasaNizucFaq({ title = "Frequently Asked Questions", items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <section className="dcv-lp-band dcv-lp-band--white">
      <div className="dcv-lp-inner dcv-lp-center">
        <p className="dcv-lp-eyebrow">Good to know</p>
        <h2 className="dcv-lp-title">{title}</h2>
        <div className="dcv-lp-faq">
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The booking tab that stays on the right edge of the screen on the Shabbat and GKDE pages (client, Zoom call 2026-11-29). Like the other
 * booking buttons it opens the booking page, or does nothing while EXPERIENCE_BOOKING_LIVE is false (client 2026-12-10).
 */
export function CasaNizucBookFloat({ href, label }: { href: string; label: string }) {
  if (!EXPERIENCE_BOOKING_LIVE) {
    return (
      <button type="button" className="dcv-lp-float">
        {label}
      </button>
    );
  }
  return (
    <Link className="dcv-lp-float" href={href}>
      {label}
    </Link>
  );
}

/**
 * Client 2026-12-07: the OU banner comes off every page until the contract with the Orthodox Union is signed ("then we put it back").
 * Set to true to bring it back on all the pages that use it (About, Resort, Experiences, GKDE and the landing page).
 */
const SHOW_OU_KASHRUT_BAND = false;

/** The black band with the client's kashrut image (OU, Glatt Kosher, Chalav Yisrael, 2026-11-30) in place of the old text. */
export function CasaNizucKashrutBand() {
  if (!SHOW_OU_KASHRUT_BAND) return null;
  return (
    <section className="dcv-lp-band dcv-lp-band--dark dcv-lp-kashrut">
      <div className="dcv-lp-inner">
        <Image
          src={AllImages.casaNizucKashrutBanner}
          alt="Exceptional Hospitality, Exceptional Kashrut. Under the strict supervision of the Orthodox Union. Glatt Kosher, Chalav Yisrael"
          sizes="(max-width: 1000px) 100vw, 940px"
        />
      </div>
    </section>
  );
}

/** A photo card with a title and a line of text, and an optional tag over the photo (pools, family, coming soon). */
export function CasaNizucPhotoCard({
  image,
  title,
  text,
  tag,
  action,
  alt,
}: {
  image?: DesignImage;
  /** Leave empty when the section heading above already names the box; pass `alt` then. */
  title: string;
  alt?: string;
  text: string;
  tag?: string;
  action?: ReactNode;
}) {
  return (
    <article className={image ? "dcv-card dcv-lp-photocard" : "dcv-card dcv-lp-photocard dcv-lp-photocard--plain"}>
      {tag && <span className="dcv-lp-tag">{tag}</span>}
      {image && <Image src={image} alt={alt ?? title} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />}
      <div className="dcv-body">
        {title && <h3>{title}</h3>}
        <p>{text}</p>
        {action}
      </div>
    </article>
  );
}

/** The soft opening switch lives in casaNizucOffer.ts, so the booking's server route can read it without loading these components. */
export { SHOW_SOFT_OPENING_SPECIAL };

/** The "Enjoy 15% off" banner above the price cards (client 2026-12-08, GKDE 2026-12-09). */
export function CasaNizucSoftOpeningOffer({ offer }: { offer: { eyebrow: string; title: string; note: string; badge: string; badgeLabel: string } }) {
  if (!SHOW_SOFT_OPENING_SPECIAL) return null;
  return (
    <div className="dcv-lp-offer">
      <div>
        <p className="dcv-lp-eyebrow">{offer.eyebrow}</p>
        <h3>{offer.title}</h3>
        <p>{offer.note}</p>
      </div>
      <div className="dcv-lp-offer-badge" aria-hidden="true">
        <b>{offer.badge}</b>
        <span>{offer.badgeLabel}</span>
      </div>
    </div>
  );
}

/** A "Book" / "Reserve" button of the Shabbat and GKDE pages: opens the booking page, or does nothing while EXPERIENCE_BOOKING_LIVE is false. */
export function CasaNizucBookButton({ href, children }: { href: string; children: ReactNode }) {
  if (!EXPERIENCE_BOOKING_LIVE) {
    return (
      <button type="button" className="dcv-btn">
        {children}
      </button>
    );
  }
  return (
    <Link className="dcv-btn" href={href}>
      {children}
    </Link>
  );
}
