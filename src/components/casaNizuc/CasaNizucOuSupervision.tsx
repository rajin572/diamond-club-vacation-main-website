"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { AllImages } from "../../../public/images/AllImages";

/**
 * Casa Nizuc dining page: "Under the strict kosher supervision of the Orthodox Union (OU)" opens a small pop-up (client request
 * 2026-12-07), the same window style as the other pop-ups. The OU logo is on top; the client is sending an OU certificate PDF for
 * the bottom of the window. Put its path here (a file in public/, for example "/brochures/casa-nizuc-ou.pdf") and it shows up.
 */
const OU_CERTIFICATE_PDF_HREF: string | null = null;

/**
 * Client 2026-12-07: the OU supervision lines ("Glatt Kosher • Chalav Yisroel" and "Under the strict kosher supervision of the Orthodox
 * Union (OU)") and their pop-up are hidden on every page until the contract with the Orthodox Union is in place ("we will add it later").
 * Set to true to bring them back on the dining, Shabbat, restaurant and Weddings & Events pages.
 */
export const SHOW_OU_SUPERVISION = true;

export function CasaNizucOuSupervision({ lines }: { lines: string[] }) {
  const [open, setOpen] = useState(false);
  const lastIndex = lines.length - 1;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!SHOW_OU_SUPERVISION) return null;

  return (
    <>
      <p className="dcv-lp-accent">
        {lines.map((line, i) =>
          i === lastIndex ? (
            <button key={line} type="button" className="dcv-ou-link" onClick={() => setOpen(true)} aria-haspopup="dialog">
              {line}
            </button>
          ) : (
            <span key={line} style={{ display: "block" }}>
              {line}
            </span>
          ),
        )}
      </p>

      {open && (
        <div className="dcv-brochure-overlay" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <div className="dcv-brochure-modal dcv-dining-popup-modal dcv-ou-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="dcv-brochure-close" onClick={() => setOpen(false)} aria-label="Close supervision window">
              <X size={20} />
            </button>

            <div className="dcv-brochure-header">
              <div className="dcv-brochure-kicker">CASA NIZUC · KOSHER DINING</div>
              <h2 className="dcv-brochure-title">Kosher Supervision</h2>
              <p className="dcv-brochure-sub">Under the strict supervision of the Orthodox Union (OU)</p>
            </div>

            <div className="dcv-brochure-preview-wrap" data-lenis-prevent>
              <div className="dcv-ou-logo-wrap">
                <Image src={AllImages.casaNizucOuLogo} alt="Orthodox Union (OU) kosher symbol" width={150} height={150} priority />
              </div>

              <div className="dcv-dining-modal-bio">
                <p>Glatt Kosher (Beit Yosef) · Chalav Yisroel</p>
              </div>

              {OU_CERTIFICATE_PDF_HREF && (
                <iframe className="dcv-ou-pdf" src={OU_CERTIFICATE_PDF_HREF} title="OU kosher certificate" />
              )}

              <div className="dcv-dining-modal-footer">
                <button type="button" className="dcv-btn dcv-btn--primary" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
