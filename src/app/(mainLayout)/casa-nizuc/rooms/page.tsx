import type { Metadata } from "next";
import { CasaNizucRoomsPage } from "@/components/casaNizuc/CasaNizucRoomsPage";
import { CASA_NIZUC_ROOMS_HREF } from "@/components/casaNizuc/casaNizucNav";
import { CASA_NIZUC_DATA } from "@/data/resorts/casa-nizuc.data";
import { CASA_NIZUC_COMING_SOON_METADATA, CASA_NIZUC_YEAR_ROUND_LIVE, CasaNizucComingSoon } from "@/components/casaNizuc/casaNizucLive";

const liveMetadata: Metadata = {
  title: "Rooms & Suites | Casa Nizuc",
  description: CASA_NIZUC_DATA.rooms.description,
  alternates: { canonical: CASA_NIZUC_ROOMS_HREF },
};

export const metadata: Metadata = CASA_NIZUC_YEAR_ROUND_LIVE ? liveMetadata : CASA_NIZUC_COMING_SOON_METADATA;

/** Rooms & Suites of the year-round Casa Nizuc (client 2026-11-23). */
export default function CasaNizucRooms() {
  if (!CASA_NIZUC_YEAR_ROUND_LIVE) return <CasaNizucComingSoon />;
  return <CasaNizucRoomsPage />;
}
