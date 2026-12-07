"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { CASA_NIZUC_PAGE } from "@/data/pages/casa-nizuc-year-round.data";
import { CasaNizucProposalForm } from "@/components/casaNizuc/CasaNizucProposalForm";

/**
 * Weddings & Events, culinary section (client 2026-12-07): the "Upgrade your stay" beverage box was replaced by an "Explore & Inquiry"
 * button. It opens a small window with the same request form as the Casa Nizuc Events page, which is emailed to the team
 * (`/api/event-proposal`) with a copy to the guest.
 */
export function WeddingsInquireButton() {
  const [open, setOpen] = useState(false);
  // The window is drawn straight inside the site wrapper (`.dcv-site`), not inside the dark banner the button sits in: there it would
  // inherit the white text and sit under the sticky header.
  const [host, setHost] = useState<Element | null>(null);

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

  return (
    <>
      <button type="button" className="dcv-btn" onClick={() => {
          setHost(document.querySelector(".dcv-site"));
          setOpen(true);
        }}
        aria-haspopup="dialog"
      >
        Explore &amp; Inquiry
      </button>

      {open && host && createPortal(
        <div className="dcv-brochure-overlay" role="dialog" aria-modal="true" aria-label="Explore and inquiry" onClick={() => setOpen(false)}>
          <div className="dcv-brochure-modal dcv-dining-popup-modal" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
            <button type="button" className="dcv-brochure-close" onClick={() => setOpen(false)} aria-label="Close inquiry window">
              <X size={20} />
            </button>

            <div className="dcv-brochure-header">
              <div className="dcv-brochure-kicker">CASA NIZUC · WEDDINGS &amp; EVENTS</div>
              <h2 className="dcv-brochure-title">Explore &amp; Inquiry</h2>
              <p className="dcv-brochure-sub">Tell us about your event and our events team will be in touch.</p>
            </div>

            <div className="dcv-brochure-preview-wrap" data-lenis-prevent>
              <CasaNizucProposalForm eventTypes={CASA_NIZUC_PAGE.eventsPage.eventTypes} source="weddings" />
            </div>
          </div>
        </div>,
        host,
      )}
    </>
  );
}
