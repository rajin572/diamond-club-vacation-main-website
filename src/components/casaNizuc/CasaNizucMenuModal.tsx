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
 * It opens in English and has an English / Español switch (client 2026-12-22); what the menu has no Spanish for stays in English.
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
  const [lang, setLang] = useState<"en" | "es">("en");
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
  const es = lang === "es";
  // The Spanish text when the switch is on Español and the menu has it, else the English.
  const t = (en: string, spanish?: string) => (es && spanish ? spanish : en);

  return (
    <>
      <button
        type="button"
        ref={opener}
        className={className}
        onClick={() => {
          setLang("en");
          setOpen(true);
        }}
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
                  aria-label={es ? "Cerrar menú" : "Close menu"}
                >
                  <X size={20} />
                </button>

                <aside className="dcv-menu-side">
                  <header className="dcv-menu-head">
                    <h2 id={`${id}-title`}>{menu.title}</h2>
                    <p>{t(menu.subtitle, menu.subtitleEs)}</p>
                    <div className="dcv-menu-lang" role="group" aria-label="Language / Idioma">
                      <button type="button" lang="en" aria-pressed={!es} onClick={() => setLang("en")}>
                        English
                      </button>
                      <button type="button" lang="es" aria-pressed={es} onClick={() => setLang("es")}>
                        Español
                      </button>
                    </div>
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
                        {t(item.label, item.labelEs)}
                      </button>
                    ))}
                  </div>

                  <footer className="dcv-menu-foot">
                    {showSupervision && (
                      <p>
                        {es
                          ? "Bajo la estricta supervisión de la Orthodox Union (OU)"
                          : "Under the strict supervision of the Orthodox Union (OU)"}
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
                  lang={lang}
                  ref={body}
                  data-lenis-prevent
                >
                  <p className="dcv-menu-mark">
                    <strong>{menu.wordmark ?? menu.title.toUpperCase()}</strong>
                    <span>{es ? "en Casa Nizuc" : "at Casa Nizuc"}</span>
                  </p>
                  {menu.kicker && <p className="dcv-menu-kicker">{t(menu.kicker, menu.kickerEs)}</p>}
                  {current.sections.map((section) => (
                    <section key={section.title} className="dcv-menu-section">
                      <h3>{t(section.title, section.titleEs)}</h3>
                      <span className="dcv-menu-rule" aria-hidden="true" />
                      {section.intro && (
                        <p className="dcv-menu-text">{t(section.intro, section.introEs)}</p>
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
                              <div className="dcv-menu-row">
                                <h4>{t(item.name, item.nameEs)}</h4>
                                {item.price && <span className="dcv-menu-price">{item.price}</span>}
                              </div>
                              {item.text && (
                                <p className="dcv-menu-text">
                                  {t(item.text, item.textEs)}
                                  {item.sup && <span className="dcv-menu-sup"> Sup. {item.sup}</span>}
                                </p>
                              )}
                              {item.tag && <p className="dcv-menu-tag">{t(item.tag, item.tagEs)}</p>}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                  {menu.priceNote && (
                    <p className="dcv-menu-pricenote">{t(menu.priceNote, menu.priceNoteEs)}</p>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
