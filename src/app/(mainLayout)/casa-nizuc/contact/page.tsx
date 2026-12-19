import type { Metadata } from "next";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";
import { ContactForm } from "@/components/contact";
import { DetailHero } from "@/components/shared/design";
import { AllImages } from "../../../../../public/images/AllImages";

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE
  ? { title: "Contact Us | Casa Nizuc", description: "Contact the Casa Nizuc team by email or on Instagram." }
  : CASA_NIZUC_COMING_SOON_METADATA;

/**
 * Contact Us of the year-round Casa Nizuc (2026-12-19). The header shows the Casa Nizuc logo and Marriott Bonvoy and the footer the
 * Casa Nizuc Instagram, both because the path starts with /casa-nizuc; the details are the Casa Nizuc email and Instagram. Below them the
 * contact form (client 2026-12-19), with the experience "Casa Nizuc by Diamond Club Vacations"; it goes to the Casa Nizuc inbox.
 */
export default function CasaNizucContactPage() {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;

  return (
    <>
      <DetailHero
        image={AllImages.casaNizucHeroWide}
        imagePosition="center 40%"
        kicker="CASA NIZUC"
        title="Contact Us"
        subtitle="We look forward to welcoming you to Casa Nizuc."
      />
      <ContactForm casaNizuc />
    </>
  );
}
