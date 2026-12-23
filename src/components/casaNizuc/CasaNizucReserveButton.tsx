"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X } from "lucide-react";
import { CASA_NIZUC_CONTACT_HREF } from "./casaNizucNav";

interface ReserveButtonProps {
  /** The restaurant's OpenTable id (the `rid` of the script the client sent). */
  rid: string;
  /** The restaurant's name, for the pop-up title. */
  restaurant: string;
  /** Classes of the button that opens the pop-up (the page's own button styles). */
  className?: string;
  children: string;
}

/**
 * The client's OpenTable script (2026-12-23), as they sent it (`newtab=false`): it puts the booking widget where the script tag is, and
 * "Find a Table" then continues in OpenTable's own overlay on this page, up to the confirmation, without opening another site.
 */
const loaderUrl = (rid: string) =>
  `https://www.opentable.com.mx/widget/reservation/loader?rid=${encodeURIComponent(rid)}&type=standard&theme=standard&color=1&dark=false&iframe=true&domain=commx&lang=en-US&newtab=false&ot_source=Restaurant%20website&cfe=true`;

const OT_ORIGIN = "https://www.opentable.com.mx";

/** Tells OpenTable's script its overlay was closed: the same "APP_CLOSED" message the overlay's own close button sends. */
function closeOpenTableOverlay(dialog: HTMLElement) {
  const frame = dialog.querySelector("iframe");
  window.dispatchEvent(new MessageEvent("message", { data: { type: "APP_CLOSED" }, origin: OT_ORIGIN, source: frame?.contentWindow ?? null }));
}

/**
 * OpenTable's booking overlay (<dialog id="ot-cfe-modal">, added to the page by their script when "Find a Table" is pressed) is OpenTable's
 * page in a frame. It is placed exactly over the body of this pop-up (between its header and its footer), so the date, time, guests and the
 * booking steps read as part of the pop-up. A click outside the card (the dialog is modal) closes the overlay and the pop-up, and so does
 * closing the pop-up; Escape does too. Closing sends OpenTable's own "APP_CLOSED" message so its script tidies up after itself.
 */
function useOpenTableOverlayInPopup() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const attach = (dialog: HTMLElement) => {
      if (dialog.dataset.dcvPlaced) return;
      dialog.dataset.dcvPlaced = "1";
      const place = () => {
        const body = document.querySelector(".dcv-reserve-body");
        if (!body) return;
        const rect = body.getBoundingClientRect();
        const set = (name: string, value: string) => dialog.style.setProperty(name, value, "important");
        set("position", "fixed");
        set("inset", "auto");
        set("margin", "0");
        set("left", `${rect.left}px`);
        set("top", `${rect.top}px`);
        set("width", `${rect.width}px`);
        set("height", `${rect.height}px`);
      };
      place();
      const body = document.querySelector(".dcv-reserve-body");
      const resizer = new ResizeObserver(place);
      if (body) resizer.observe(body);
      window.addEventListener("resize", place);
      cleanups.push(() => {
        resizer.disconnect();
        window.removeEventListener("resize", place);
      });
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        closeOpenTableOverlay(dialog);
        document.querySelector<HTMLButtonElement>(".dcv-reserve-modal .dcv-brochure-close")?.click();
      });
    };
    const check = () => {
      const dialog = document.getElementById("ot-cfe-modal");
      if (dialog) attach(dialog);
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      cleanups.forEach((fn) => fn());
      const dialog = document.getElementById("ot-cfe-modal");
      if (dialog) closeOpenTableOverlay(dialog);
    };
  }, []);
}

/** Adds OpenTable's script inside the pop-up; it removes the script (and what it added in the pop-up) when the pop-up closes. */
function OpenTableWidget({ rid, onReady }: { rid: string; onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  useOpenTableOverlayInPopup();

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    // Added one tick later and cancelled on cleanup, so a development double-run adds OpenTable's script (and its widget) only once.
    const timer = window.setTimeout(() => {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = loaderUrl(rid);
      script.async = true;
      script.onload = onReady;
      script.onerror = onReady;
      container.appendChild(script);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      container.replaceChildren();
    };
  }, [rid, onReady]);

  return <div ref={host} className="dcv-reserve-host" />;
}

/**
 * "Book your table": the restaurant's OpenTable booking in a pop-up on the site (client 2026-12-22), so nobody is sent to another website.
 * Escape, the close button and a click outside close it.
 */
export function CasaNizucReserveButton({ rid, restaurant, className = "dcv-btn", children }: ReserveButtonProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  // OpenTable's script tells the page whether its booking overlay can open here; it cannot when the browser blocks third-party cookies.
  const [blocked, setBlocked] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  // Stable, so the script is added once per opening and not again when the pop-up re-renders.
  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!open) return;
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "OT_IS_MODAL_OVERLAY_SUPPORTED") setBlocked(event.data.value === false);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open]);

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
          setReady(false);
          setBlocked(false);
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
              <div className="dcv-brochure-modal dcv-reserve-modal" onClick={(event) => event.stopPropagation()}>
                <button type="button" className="dcv-brochure-close" onClick={() => setOpen(false)} aria-label="Close">
                  <X size={20} />
                </button>
                <header className="dcv-reserve-head">
                  <p>Reservations</p>
                  <h2 id={`${id}-title`}>{restaurant}</h2>
                  <span>Choose your date, time and number of guests.</span>
                </header>
                <div className="dcv-reserve-body">
                  {!ready && (
                    <p className="dcv-reserve-loading" aria-hidden="true">
                      Loading availability…
                    </p>
                  )}
                  <OpenTableWidget rid={rid} onReady={markReady} />
                </div>
                {blocked && (
                  <p className="dcv-reserve-note" role="status">
                    Your browser blocks third-party cookies, so &ldquo;Find a Table&rdquo; opens the booking on OpenTable in a new tab. To book inside this
                    window, allow third-party cookies for this site.
                  </p>
                )}
                <p className="dcv-reserve-foot">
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
