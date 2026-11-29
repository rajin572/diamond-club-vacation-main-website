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
  Moon,
  ShoppingBag,
  Star,
  Sun,
  Sunrise,
  Trophy,
  Users,
} from "lucide-react";
import type { DesignImage } from "@/components/shared/design";
import { AllImages } from "../../../public/images/AllImages";

const ICONS: Record<string, ReactNode> = {
  key: <KeyRound size={26} aria-hidden="true" />,
  flame: <Flame size={26} aria-hidden="true" />,
  moon: <Moon size={26} aria-hidden="true" />,
  sunrise: <Sunrise size={26} aria-hidden="true" />,
  sun: <Sun size={26} aria-hidden="true" />,
  star: <Star size={26} aria-hidden="true" />,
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

/** "Exceptional Hospitality, Exceptional Kashrut" band. */
export function CasaNizucKashrutBand({ title, line }: { title: string; line: string }) {
  return (
    <section className="dcv-lp-band dcv-lp-band--dark dcv-lp-kashrut">
      <div className="dcv-lp-inner dcv-lp-center">
        <h2 className="dcv-lp-title">{title}</h2>
        <p className="dcv-lp-eyebrow">{line}</p>
      </div>
    </section>
  );
}

/** Closing line of the landing page, with the Diamond Club mark. */
export function CasaNizucBrandBand({ text }: { text: string }) {
  return (
    <section className="dcv-lp-brandband">
      <Image src={AllImages.logo} alt="Diamond Club Vacations" width={64} height={64} />
      <p>{text}</p>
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
}: {
  image?: DesignImage;
  title: string;
  text: string;
  tag?: string;
  action?: ReactNode;
}) {
  return (
    <article className={image ? "dcv-card dcv-lp-photocard" : "dcv-card dcv-lp-photocard dcv-lp-photocard--plain"}>
      {tag && <span className="dcv-lp-tag">{tag}</span>}
      {image && <Image src={image} alt={title} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />}
      <div className="dcv-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {action}
      </div>
    </article>
  );
}
