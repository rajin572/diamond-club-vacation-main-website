import type { Metadata } from "next";
import { CasaNizucBooking } from "@/components/casaNizuc/CasaNizucBooking";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";
import { CASA_NIZUC_SUB_NAV } from "@/components/casaNizuc/casaNizucNav";
import { DetailHero, SubNav } from "@/components/shared/design";
import { AllImages } from "../../../../../public/images/AllImages";

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE
  ? { title: "Experience Booking | Casa Nizuc", robots: { index: false } }
  : CASA_NIZUC_COMING_SOON_METADATA;

/** The experience booking (a demonstration) opened by the Shabbat and GKDE "Book" buttons (client 2026-12-08). */
export default async function CasaNizucBookPage({ searchParams }: { searchParams: Promise<{ experience?: string | string[] }> }) {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;
  const initial = (await searchParams).experience === "shabbat" ? "shabbat" : "gkde";

  return (
    <>
      <DetailHero
        image={AllImages.casaNizucHeroWide}
        imagePosition="center 40%"
        kicker="CASA NIZUC"
        title="Experience Booking Platform"
        subtitle="Gourmet Kosher Dining & Shabbat Reservations"
        logo={{ image: AllImages.casaNizucLogoWhite, alt: "Casa Nizuc Resort & Spa", position: "left" }}
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />
      <CasaNizucBooking key={initial} initial={initial} />
    </>
  );
}
