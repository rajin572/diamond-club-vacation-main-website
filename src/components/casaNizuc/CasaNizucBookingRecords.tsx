"use client";

import { useRef, useState } from "react";
import { EXPERIENCES, HOTEL_EMAIL, downloadFile, money, niceDate, type Booking } from "./casaNizucBookingRules";

type Audience = "hotel" | "guest";

function emailRows(booking: Booking): [string, string][] {
  return [
    ["Experience confirmation", booking.reference],
    ["Linked hotel confirmation", booking.hotel ? `${booking.hotel} (unverified)` : "Not provided"],
    ["Guest name", booking.name],
    ["Experience", EXPERIENCES[booking.pkg].name],
    ["Dates", `${niceDate(booking.start)} to ${niceDate(booking.end)}`],
    ["Adults (13+)", String(booking.adults)],
    ["Children (4 to 12)", String(booking.kids)],
    ["Young children (1 to 3)", String(booking.babies)],
    ["Infants (under 1)", `${booking.infants} (complimentary)`],
    ["Hotel guest status", "Not verified (demo)"],
    ...(booking.fridayFee > 0 ? ([["Shabbat dinner supplement", money(booking.fridayFee)]] as [string, string][]) : []),
    ...(booking.lateFee > 0 ? ([["Last-minute booking supplement (15%)", money(booking.lateFee)]] as [string, string][]) : []),
    ["Total", money(booking.total)],
    ["Payment status", "SIMULATED PAID, NO CHARGE"],
  ];
}

/** Styles of the downloaded copy, which opens outside the site. */
const DOWNLOAD_CSS =
  "body{font:14px/1.7 Arial,sans-serif;color:#222;max-width:640px;margin:24px auto}h3{font:400 24px Georgia,serif}table{width:100%;border-collapse:collapse}td{padding:9px;border-bottom:1px solid #eee}td+td{text-align:right;font-weight:700}";

/** The two confirmation emails of a demo booking, shown on screen: nothing is sent from here. */
export function CasaNizucBookingEmails({ booking }: { booking: Booking }) {
  const [audience, setAudience] = useState<Audience>("hotel");
  const preview = useRef<HTMLDivElement>(null);
  const hotel = audience === "hotel";
  const to = hotel ? HOTEL_EMAIL : booking.email;
  const title = hotel ? "New Experience Reservation" : "Your Experience Reservation Is Confirmed";

  const download = () =>
    downloadFile(
      `Casa-Nizuc-${audience}-email-${booking.reference}.html`,
      `<!doctype html><meta charset="utf-8"><style>${DOWNLOAD_CSS}</style>${preview.current?.innerHTML ?? ""}`,
      "text/html",
    );

  const openDraft = () => {
    const subject = `[DEMO] Casa Nizuc ${title} · ${booking.reference}`;
    const body = ["Casa Nizuc, demonstration only. No real payment or hotel reservation has been made.", "", ...emailRows(booking).map(([label, value]) => `${label}: ${value}`)];
    window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join("\n"))}`;
  };

  return (
    <div className="dcv-bk-emails">
      <div className="dcv-bk-tools">
        <button type="button" aria-pressed={hotel} onClick={() => setAudience("hotel")}>
          Hotel email
        </button>
        <button type="button" aria-pressed={!hotel} onClick={() => setAudience("guest")}>
          Guest email
        </button>
        <button type="button" onClick={download}>
          Download HTML email
        </button>
        <button type="button" onClick={openDraft}>
          Open test email draft ↗
        </button>
      </div>
      <div className="dcv-bk-email" ref={preview}>
        <p className="dcv-bk-emailmeta">
          <b>From:</b> Casa Nizuc Kosher Reservations
          <br />
          <b>To:</b> {to}
          <br />
          <b>Subject:</b> [DEMO] {title} · {booking.reference}
        </p>
        <div className="dcv-bk-emailbody">
          <p className="dcv-lp-eyebrow">Demonstration · Not a real charge</p>
          <h3>{title}</h3>
          <p>
            {hotel
              ? "A new experience reservation has been recorded in the Casa Nizuc demonstration."
              : `Dear ${booking.name}, thank you for choosing Casa Nizuc. We look forward to welcoming you.`}
          </p>
          <table>
            <tbody>
              {emailRows(booking).map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>{hotel ? "Please review the booking details in the demonstration reservations dashboard." : "Please keep your experience confirmation number for your records."}</p>
          <p>Casa Nizuc Kosher Reservations</p>
        </div>
      </div>
    </div>
  );
}

const COLUMNS = ["Reference", "Guest", "Package", "Dates", "Hotel reference", "Total", "Status"];

function exportCsv(bookings: Booking[]) {
  const rows = [
    ["Reference", "Name", "Email", "Phone", "Package", "Start", "End", "Adults", "Children 4-12", "Children 1-3", "Infants under 1", "Hotel confirmation", "Subtotal", "Shabbat dinner supplement", "Late booking supplement", "Total", "Payment status"],
    ...bookings.map((b) => [b.reference, b.name, b.email, b.phone, EXPERIENCES[b.pkg].short, b.start, b.end, b.adults, b.kids, b.babies, b.infants, b.hotel, b.base, b.fridayFee, b.lateFee, b.total, "SIMULATED PAID"]),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  downloadFile("casa-nizuc-demo-reservations.csv", csv, "text/csv");
}

/** "Hotel Reservations Dashboard" of the demo: the bookings made in this browser. */
export function CasaNizucBookingDashboard({ bookings, onBack, onClear }: { bookings: Booking[]; onBack: () => void; onClear: () => void }) {
  return (
    <div className="dcv-lp-box">
      <p className="dcv-lp-eyebrow">Casa Nizuc Operations</p>
      <h2 className="dcv-bk-title">Experience Reservations Dashboard</h2>
      <p>Demo bookings stored locally in this browser only.</p>
      <div className="dcv-bk-tools">
        <button type="button" onClick={onBack}>
          ← Back to booking
        </button>
        <button type="button" onClick={() => exportCsv(bookings)} disabled={!bookings.length}>
          Export reservations CSV
        </button>
        <button type="button" onClick={() => window.confirm("Clear all local demo reservations?") && onClear()} disabled={!bookings.length}>
          Clear demo bookings
        </button>
      </div>
      {bookings.length ? (
        <div className="dcv-bk-tablewrap">
          <table className="dcv-bk-table">
            <thead>
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.reference}>
                  <td>{b.reference}</td>
                  <td>
                    {b.name}
                    <br />
                    {b.email}
                  </td>
                  <td>{EXPERIENCES[b.pkg].short}</td>
                  <td>
                    {niceDate(b.start)} to {niceDate(b.end)}
                  </td>
                  <td>{b.hotel || "Not provided"}</td>
                  <td>{money(b.total)}</td>
                  <td>DEMO PAID</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No demonstration bookings yet. Complete a test booking to see it here.</p>
      )}
    </div>
  );
}
