"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { CasaNizucReserveButton } from "./CasaNizucReserveButton";
import { CASA_NIZUC_CONTACT_HREF } from "./casaNizucNav";

export interface ReserveListVenue {
  slug: string;
  /** The restaurant's name as the pop-up shows it ("Ashan Steakhouse"). */
  title: string;
  concept: string;
  image: StaticImageData;
  /** Its OpenTable id; a restaurant without one sends the guest to the Casa Nizuc contact page. */
  rid?: string;
}

interface ReserveListProps {
  venues: ReserveListVenue[];
  /** Classes of the button that opens the list (the page's own button styles). */
  className?: string;
  children: string;
}

/**
 * "Book your table" on the Dining page (client 2026-12-23): a pop-up with the restaurants that take reservations; choosing one opens that
 * restaurant's own booking pop-up (CasaNizucReserveButton) on top of it. Escape, the close button and a click outside close it.
 */
export function CasaNizucReserveList({ venues, className = "dcv-btn", children }: ReserveListProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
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
      <button type="button" ref={opener} className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {children}
      </button>

      {open &&
        createPortal(
          <div className="dcv-menu-portal">
            <div className="dcv-brochure-overlay" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} onClick={() => setOpen(false)}>
              <div className="dcv-brochure-modal dcv-rlist" onClick={(event) => event.stopPropagation()}>
                <button type="button" className="dcv-brochure-close" onClick={() => setOpen(false)} aria-label="Close">
                  <X size={20} />
                </button>
                <header className="dcv-reserve-head">
                  <p>Reservations</p>
                  <h2 id={`${id}-title`}>Book your table</h2>
                  <span>Choose a restaurant.</span>
                </header>
                <ul className="dcv-rlist-items" data-lenis-prevent>
                  {venues.map((venue) => (
                    <li key={venue.slug}>
                      <div className="dcv-rlist-photo">
                        <Image src={venue.image} alt="" fill sizes="96px" />
                      </div>
                      <div className="dcv-rlist-text">
                        <h3>{venue.title}</h3>
                        <p>{venue.concept}</p>
                      </div>
                      {venue.rid ? (
                        <CasaNizucReserveButton rid={venue.rid} restaurant={venue.title} className="dcv-btn dcv-rlist-btn">
                          Book your table
                        </CasaNizucReserveButton>
                      ) : (
                        <Link className="dcv-btn dcv-rlist-btn" href={CASA_NIZUC_CONTACT_HREF}>
                          Book your table
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
