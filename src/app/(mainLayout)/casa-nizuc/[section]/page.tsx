import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CasaNizucSectionView } from "@/components/casaNizuc";
import { CASA_NIZUC_SECTION_SLUGS, isCasaNizucSectionSlug } from "@/components/casaNizuc/CasaNizucSectionView";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CASA_NIZUC_ABOUT_PAGE, CASA_NIZUC_EXPERIENCES_PAGE, CASA_NIZUC_RESORT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { CASA_NIZUC_HREF } from "@/lib/routes";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";

interface PageProps {
  params: Promise<{ section: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASA_NIZUC_SECTION_SLUGS.map((section) => ({ section }));
}

const TITLES = { overview: "About", about: "About", resort: "The Resort", experiences: "Experiences & Packages", shabbat: "Shabbat", dining: "Dining", gkde: "GKDE", ofek: "Ofek", calendar: "Calendar of Events", events: "Events & Celebrations" } as const;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section } = await params;
  if (!isCasaNizucSectionSlug(section)) return { title: "Page Not Found" };
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return CASA_NIZUC_COMING_SOON_METADATA;

  const { eventsPage, shabbat, dining, gkde, seasons } = CASA_NIZUC_PAGE;
  const description = { overview: CASA_NIZUC_ABOUT_PAGE.intro[0], about: CASA_NIZUC_ABOUT_PAGE.intro[0], resort: CASA_NIZUC_RESORT_PAGE.description, experiences: CASA_NIZUC_EXPERIENCES_PAGE.lead, shabbat: shabbat.lead, dining: dining.lead, gkde: gkde.lead, ofek: gkde.ofek.lead, calendar: seasons.lead, events: eventsPage.intro }[section];

  return { title: `${TITLES[section]} | Casa Nizuc`, description };
}

/** Shabbat, Dining, GKDE and Ofek of the year-round Casa Nizuc, each on its own page (client 2026-10-27). */
export default async function CasaNizucSectionPage({ params }: PageProps) {
  const { section } = await params;
  if (!isCasaNizucSectionSlug(section)) notFound();
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;
  if (section === "overview") redirect(`${CASA_NIZUC_HREF}/about`);

  return <CasaNizucSectionView slug={section} />;
}
