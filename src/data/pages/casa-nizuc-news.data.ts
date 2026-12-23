import type { StaticImageData } from "next/image";
import { AllImages } from "../../../public/images/AllImages";

/**
 * The News Feed of the year-round Casa Nizuc (client 2026-12-23): the client adds a new item every now and then. To add one, put its PDF in
 * public/brochures and add an entry at the top of CASA_NIZUC_NEWS (the page sorts by `date`, newest first).
 */
export interface NewsItem {
  /** Unique, used as the React key. */
  id: string;
  /** ISO date (yyyy-mm-dd): the order of the feed and the date shown. */
  date: string;
  /** A small gold label above the title ("Press release", "News", "Announcement"). */
  category: string;
  title: string;
  summary: string;
  image: StaticImageData;
  /** The PDF the item opens (a file in public/brochures). */
  pdfHref: string;
  /** The text of the button; "Read more" when missing. */
  cta?: string;
}

export const CASA_NIZUC_NEWS: NewsItem[] = [
  {
    id: "press-release-2026-12-21",
    date: "2026-12-21",
    category: "Press release",
    title: "Casa Nizuc Sets a New Standard for Kosher Hospitality in Cancún and Worldwide",
    summary:
      "Marriott and Diamond Club Vacations announce the soft opening of the year-round kosher program at Casa Nizuc, A Tribute Portfolio Resort, on December 21, 2026 in the Mexican Caribbean.",
    image: AllImages.casaNizucPool,
    pdfHref: "/brochures/casa-nizuc-press-release-2026-12-21.pdf",
    cta: "Read the press release (PDF)",
  },
];
