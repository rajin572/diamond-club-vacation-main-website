"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * This week's Shabbos times for Cancun (client's widget, 2026-11-29): the parsha, the dates, candle lighting and Havdalah, read live from
 * Hebcal. The week is the coming Saturday in Cancun time; it is looked up again every minute and when the tab becomes visible, and
 * only fetched again when the week has changed. The wording is the client's own.
 */

const TIMEZONE = "America/Cancun";
const CANCUN_GEONAME_ID = "3531673";
const CANDLE_MINUTES_BEFORE_SUNSET = "18";

type Times = { parsha: string; dates: string; start: string; end: string };
type HebcalItem = { category: string; title: string; date: string };

const LOADING: Times = { parsha: "Loading...", dates: "", start: "--:--", end: "--:--" };
const UNAVAILABLE: Times = { parsha: "Shabbos Times", dates: "", start: "Unavailable", end: "Unavailable" };

const timeFormat = new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, hour: "numeric", minute: "2-digit", hour12: true });
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });

/** The Friday and Saturday of the current Shabbos, as noon-UTC dates built from today's date in Cancun. */
function shabbosDates() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const today = new Date(Date.UTC(get("year"), get("month") - 1, get("day"), 12));
  const saturday = new Date(today);
  saturday.setUTCDate(today.getUTCDate() + (6 - today.getUTCDay()));
  const friday = new Date(saturday);
  friday.setUTCDate(saturday.getUTCDate() - 1);
  return { friday, saturday };
}

/** `aside`: a box shown on the right of the times card (the On Site Shul, client 2026-12-07). Without it the card is centred on its own. */
export function CasaNizucShabbatTimes({ aside }: { aside?: ReactNode }) {
  const [times, setTimes] = useState<Times>(LOADING);

  useEffect(() => {
    let loadedWeek = "";
    let cancelled = false;

    async function update() {
      try {
        const { friday, saturday } = shabbosDates();
        const fridayISO = friday.toISOString().slice(0, 10);
        const saturdayISO = saturday.toISOString().slice(0, 10);
        if (loadedWeek === saturdayISO) return;

        const url =
          "https://www.hebcal.com/shabbat?cfg=json" +
          `&geonameid=${CANCUN_GEONAME_ID}&b=${CANDLE_MINUTES_BEFORE_SUNSET}&M=on&lg=ashkenazi&leyning=off&dt=${fridayISO}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Hebcal unavailable");
        const data: { items: HebcalItem[] } = await response.json();

        const parsha = data.items.find((i) => i.category === "parashat" && i.date.slice(0, 10) === saturdayISO);
        const start = data.items.find((i) => i.category === "candles" && i.date.slice(0, 10) === fridayISO);
        const end = data.items.find((i) => i.category === "havdalah" && i.date.slice(0, 10) === saturdayISO);

        if (cancelled) return;
        setTimes({
          parsha: parsha ? parsha.title.replace(/^(Parashat|Parashas|Parshat|Parshas)\s+/, "Parshas ") : "Shabbos / Yom Tov",
          dates: dateFormat.formatRange(friday, saturday),
          start: start ? timeFormat.format(new Date(start.date)) : "Unavailable",
          end: end ? timeFormat.format(new Date(end.date)) : "Unavailable",
        });
        loadedWeek = saturdayISO;
      } catch {
        if (!cancelled) setTimes(UNAVAILABLE);
      }
    }

    update();
    const timer = setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section className="dcv-lp-band dcv-lp-times-band" aria-label="This week's Shabbos times">
      <div className={aside ? "dcv-lp-inner dcv-lp-times-split" : "dcv-lp-inner"}>
        <div className="dcv-lp-times">
          <p className="dcv-lp-eyebrow">This week at Casa Nizuc</p>
          <h2 className="dcv-lp-times-parsha">{times.parsha}</h2>
          <p className="dcv-lp-times-dates">{times.dates}</p>
          <div className="dcv-lp-times-cols">
            <div>
              <span>Shabbos Starts</span>
              <b>{times.start}</b>
              <small>Friday</small>
            </div>
            <div>
              <span>Shabbos Ends</span>
              <b>{times.end}</b>
              <small>Saturday</small>
            </div>
          </div>
          <p className="dcv-lp-times-place">Cancun, Mexico</p>
          <p className="dcv-lp-times-credit">
            <a href="https://www.hebcal.com/" target="_blank" rel="noopener noreferrer">
              Powered by Hebcal
            </a>
          </p>
        </div>
        {aside}
      </div>
    </section>
  );
}
