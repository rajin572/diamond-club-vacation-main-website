import type { Metadata } from "next";
import { CasaNizucBooking } from "@/components/casaNizuc/CasaNizucBooking";
import { ratesFromPages } from "@/components/casaNizuc/casaNizucBookingRules";
import { SHOW_SOFT_OPENING_SPECIAL } from "@/components/casaNizuc/CasaNizucBlocks";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";
import { CASA_NIZUC_SUB_NAV, SOLA_PAYMENT_SITE_URL } from "@/components/casaNizuc/casaNizucNav";
import { DetailHero, SubNav } from "@/components/shared/design";
import { CASA_NIZUC_GKDE_PAGE, CASA_NIZUC_SHABBAT_PAGE } from "@/data/pages/casa-nizuc-site.data";
import { getCardPaymentSettings } from "@/service/PaymentService/getCardPaymentSettings";
import { AllImages } from "../../../../../public/images/AllImages";

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE
  ? { title: "Booking Platform | Casa Nizuc", robots: { index: false } }
  : CASA_NIZUC_COMING_SOON_METADATA;

/** The experience booking (a demonstration) opened by the Shabbat and GKDE "Book" buttons (client 2026-12-08). */
export default async function CasaNizucBookPage({ searchParams }: { searchParams: Promise<{ experience?: string | string[] }> }) {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;
  const initial = (await searchParams).experience === "shabbat" ? "shabbat" : "gkde";
  const cardPayment = SOLA_PAYMENT_SITE_URL ? null : await getCardPaymentSettings();

  return (
    <>
      {/* Client 2026-12-09: the title is "Booking Platform" with no logo on the banner; 2026-12-10: the gold "CASA NIZUC" kicker is back above it */}
      <DetailHero
        image={AllImages.casaNizucHeroWide}
        imagePosition="center 40%"
        kicker="CASA NIZUC"
        title="Booking Platform"
        subtitle="Gourmet Kosher Dining & Shabbat Reservations"
      />
      <SubNav items={CASA_NIZUC_SUB_NAV} label="Casa Nizuc sections" />
      {/* The prices are the ones of the Shabbat and GKDE pages, so they change in one place (client 2026-12-09) */}
      <CasaNizucBooking
        key={initial}
        initial={initial}
        rates={ratesFromPages(CASA_NIZUC_SHABBAT_PAGE.prices, CASA_NIZUC_GKDE_PAGE.prices)}
        offer={SHOW_SOFT_OPENING_SPECIAL}
        cardPayment={cardPayment}
        paymentSite={SOLA_PAYMENT_SITE_URL}
      />
    </>
  );
}
