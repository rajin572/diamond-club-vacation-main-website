"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { VenueMenu } from "@/data/pages/casa-nizuc-menus.data";

interface MenuButtonProps {
  menu: VenueMenu;
  children: string;
  /** Classes of the button that opens the menu (the page's own button styles). */
  className?: string;
  /** Shows the "Under the strict supervision of the Orthodox Union" line of the printed menu; follows the page's OU switch. */
  showSupervision?: boolean;
}

/**
 * "View menu": opens the restaurant's menu in a pop-up like the kosher supervision one, with a tab for each part of the menu (sushi, grill,
 * desserts...) instead of a PDF (client 2026-12-10). Mouse and keyboard: arrows, Home and End move between the tabs, Escape closes.
 */
export function CasaNizucMenuButton({
  menu,
  children,
  className = "dcv-btn",
  showSupervision = false,
}: MenuButtonProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const body = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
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

  const choose = (index: number) => {
    setTab(index);
    tabs.current[index]?.focus();
    // A new tab starts at its top, and the chosen tab is brought into view in the scrolling tab row.
    body.current?.scrollTo({ top: 0 });
    tabs.current[index]?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  const onTabKey = (event: KeyboardEvent) => {
    const last = menu.tabs.length - 1;
    // The tabs are a column on wide screens and a row on small ones, so both pairs of arrows move between them.
    const next = {
      ArrowRight: Math.min(tab + 1, last),
      ArrowDown: Math.min(tab + 1, last),
      ArrowLeft: Math.max(tab - 1, 0),
      ArrowUp: Math.max(tab - 1, 0),
      Home: 0,
      End: last,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      choose(next);
    }
  };

  const current = menu.tabs[tab];

  return (
    <>
      <button
        type="button"
        ref={opener}
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {children}
      </button>

      {/* In the page's body, not next to the button: the banner the button sits in would cut the pop-up off and put the menu bar over it. */}
      {open &&
        createPortal(
          <div className="dcv-menu-portal">
            <div
              className="dcv-brochure-overlay"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${id}-title`}
              onClick={() => setOpen(false)}
            >
              <div
                className="dcv-brochure-modal dcv-menu-modal"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="dcv-brochure-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>

                <aside className="dcv-menu-side">
                  <header className="dcv-menu-head">
                    <h2 id={`${id}-title`}>{menu.title}</h2>
                    <p>{menu.subtitle}</p>
                  </header>

                  <div
                    className="dcv-menu-tabs"
                    role="tablist"
                    aria-label={`${menu.title} menu`}
                    data-lenis-prevent
                  >
                    {menu.tabs.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        role="tab"
                        id={`${id}-tab-${index}`}
                        aria-selected={index === tab}
                        aria-controls={`${id}-panel`}
                        tabIndex={index === tab ? 0 : -1}
                        ref={(element) => {
                          tabs.current[index] = element;
                        }}
                        onClick={() => choose(index)}
                        onKeyDown={onTabKey}
                      >
                        <small aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </small>
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <footer className="dcv-menu-foot">
                    {showSupervision && (
                      <p>
                        Under the strict supervision of the Orthodox Union (OU)
                      </p>
                    )}
                    <p>{menu.footer}</p>
                  </footer>
                </aside>

                <div
                  className="dcv-menu-body"
                  role="tabpanel"
                  id={`${id}-panel`}
                  aria-labelledby={`${id}-tab-${tab}`}
                  ref={body}
                  data-lenis-prevent
                >
                  <p className="dcv-menu-mark">
                    <strong>{menu.wordmark ?? menu.title.toUpperCase()}</strong>
                    <span>at Casa Nizuc</span>
                  </p>
                  {current.sections.map((section) => (
                    <section key={section.title} className="dcv-menu-section">
                      <h3>{section.title}</h3>
                      {section.titleEs && (
                        <p className="dcv-menu-es">{section.titleEs}</p>
                      )}
                      <span className="dcv-menu-rule" aria-hidden="true" />
                      {section.intro && (
                        <p className="dcv-menu-text">{section.intro}</p>
                      )}
                      {section.introEs && (
                        <p className="dcv-menu-es dcv-menu-es--text">
                          {section.introEs}
                        </p>
                      )}
                      {section.items.length > 0 && (
                        <ul
                          className={
                            section.compact
                              ? "dcv-menu-items dcv-menu-items--compact"
                              : "dcv-menu-items"
                          }
                        >
                          {section.items.map((item) => (
                            <li key={item.name}>
                              <h4>{item.name}</h4>
                              {item.nameEs && (
                                <p className="dcv-menu-es">{item.nameEs}</p>
                              )}
                              {item.text && (
                                <p className="dcv-menu-text">{item.text}</p>
                              )}
                              {item.textEs && (
                                <p className="dcv-menu-es dcv-menu-es--text">
                                  {item.textEs}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
