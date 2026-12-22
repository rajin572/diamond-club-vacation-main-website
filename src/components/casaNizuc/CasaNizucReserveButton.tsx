"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X } from "lucide-react";
import { CASA_NIZUC_CONTACT_HREF } from "./casaNizucNav";

interface ReserveButtonProps {
  /** The restaurant's OpenTable id (the `rid` of the widget the client sent). */
  rid: string;
  /** The restaurant's name, for the pop-up title. */
  restaurant: string;
  /** Classes of the button that opens the pop-up (the page's own button styles). */
  className?: string;
  children: string;
}

/**
 * false: the pop-up shows OpenTable's reservation widget (the one the client sent), which always loads. "Find a Table" then continues on OpenTable.
 * true: the pop-up shows OpenTable's whole booking page in the frame, so the guest never leaves the site, but OpenTable's bot protection
 * answers "Access Denied" to this frame in many browsers (2026-12-22); switch it on only once OpenTable lets dcvacations.com frame it.
 */
const FRAME_BOOKING_PAGE = false;

/** The widget (date, time, guests, "Find a Table"): the same page the client's loader script puts in a frame. */
const widgetUrl = (rid: string) =>
  `https://www.opentable.com.mx/widget/reservation/canvas?rid=${encodeURIComponent(rid)}&type=standard&theme=standard&color=1&dark=false&iframe=true&domain=commx&lang=en-US&newtab=false&ot_source=Restaurant%20website&cfe=true`;

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * OpenTable's own booking page of the restaurant (date, time and guests, then the guest's details and the confirmation): the page their
 * widget opens in a new tab, shown inside the pop-up instead. It starts on today at 7:00 PM for 2 guests, as the widget does.
 */
const bookingUrl = (rid: string) => {
  const now = new Date();
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return `https://www.opentable.com.mx/booking/restref/availability?rid=${encodeURIComponent(rid)}&restref=${encodeURIComponent(rid)}&lang=en-US&color=1&r3uid=cfe&dark=false&partysize=2&datetime=${encodeURIComponent(`${date}T19:00`)}&ot_source=Restaurant%20website`;
};

/**
 * "Book your table": the restaurant's OpenTable booking in a pop-up on the site (client 2026-12-22); see FRAME_BOOKING_PAGE for how far it goes.
 * Escape, the close button and a click outside close it.
 */
export function CasaNizucReserveButton({ rid, restaurant, className = "dcv-btn", children }: ReserveButtonProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [src, setSrc] = useState("");
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const button = opener.current;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        ref={opener}
        className={className}
        onClick={() => {
          setSrc(FRAME_BOOKING_PAGE ? bookingUrl(rid) : widgetUrl(rid));
          setLoaded(false);
          setOpen(true);
        }}
        aria-haspopup="dialog"
      >
        {children}
      </button>

      {open &&
        createPortal(
          <div className="dcv-menu-portal">
            <div className="dcv-brochure-overlay" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} onClick={() => setOpen(false)}>
              <div className={`dcv-brochure-modal dcv-reserve-modal${FRAME_BOOKING_PAGE ? " dcv-reserve-modal--booking" : ""}`} onClick={(event) => event.stopPropagation()}>
                <button type="button" className="dcv-brochure-close" onClick={() => setOpen(false)} aria-label="Close">
                  <X size={20} />
                </button>
                <header className="dcv-reserve-head">
                  <p>Reservations</p>
                  <h2 id={`${id}-title`}>{restaurant}</h2>
                  <span>{FRAME_BOOKING_PAGE ? "Choose your date, time and number of guests, then confirm your table." : "Choose your date, time and number of guests."}</span>
                </header>
                <div className="dcv-reserve-body" data-lenis-prevent>
                  {!loaded && (
                    <p className="dcv-reserve-loading" aria-hidden="true">
                      Loading availability…
                    </p>
                  )}
                  <iframe className="dcv-reserve-frame" src={src} title={`Book a table at ${restaurant}`} onLoad={() => setLoaded(true)} />
                </div>
                <p className="dcv-reserve-foot">
                  {FRAME_BOOKING_PAGE && (
                    <>
                      Not loading?{" "}
                      <a href={src} target="_blank" rel="noopener noreferrer">
                        Open on OpenTable
                      </a>{" "}
                      ·{" "}
                    </>
                  )}
                  Questions? <Link href={CASA_NIZUC_CONTACT_HREF}>Contact Casa Nizuc</Link>
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
