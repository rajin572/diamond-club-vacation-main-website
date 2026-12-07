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

/** The booking tab that stays on the right edge of the screen on the Shabbat and GKDE pages (client, Zoom call 2026-11-29). */
export function CasaNizucBookFloat({ href, label }: { href: string; label: string }) {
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
