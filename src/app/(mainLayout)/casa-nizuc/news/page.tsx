import type { Metadata } from "next";
import Image from "next/image";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";
import { DetailHero } from "@/components/shared/design";
import { CASA_NIZUC_NEWS } from "@/data/pages/casa-nizuc-news.data";
import { AllImages } from "../../../../../public/images/AllImages";

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE
  ? { title: "News Feed | Casa Nizuc", description: "News and press releases from Casa Nizuc, A Tribute Portfolio Resort in Cancún." }
  : CASA_NIZUC_COMING_SOON_METADATA;

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

/**
 * News Feed of the year-round Casa Nizuc (client 2026-12-23): the news and press releases, newest first, each opening its PDF.
 * The items are in src/data/pages/casa-nizuc-news.data.ts, so a new one is a new entry there.
 */
export default function CasaNizucNewsPage() {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;

  const items = [...CASA_NIZUC_NEWS].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <DetailHero
        image={AllImages.casaNizucHeroWide}
        imagePosition="center 40%"
        kicker="CASA NIZUC"
        title="News Feed"
        subtitle="The latest news and announcements from Casa Nizuc."
      />
      <section className="dcv-lp-band">
        <div className="dcv-lp-inner">
          <ul className="dcv-news">
            {items.map((item) => (
              <li key={item.id}>
                <article className="dcv-news-card">
                  <div className="dcv-news-photo">
                    <Image src={item.image} alt="" fill sizes="(max-width: 900px) 100vw, 360px" />
                  </div>
                  <div className="dcv-news-body">
                    <p className="dcv-lp-eyebrow">
                      {item.category} · <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </p>
                    <h2>{item.title}</h2>
                    <p>{item.summary}</p>
                    <a className="dcv-btn" href={item.pdfHref} target="_blank" rel="noopener noreferrer">
                      {item.cta ?? "Read more"}
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
