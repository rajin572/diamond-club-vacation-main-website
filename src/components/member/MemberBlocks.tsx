import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { EXPERIENCES, GUEST_TYPES, daysBetween, money, niceDate } from "@/components/casaNizuc/casaNizucBookingRules";
import type { Selection } from "@/components/casaNizuc/casaNizucBookingRules";
import { PRICE_TO_CONFIRM } from "./member.data";
import type { BookingStatus, MemberBooking, MemberContact, MemberRequest, RequestStatus } from "./member.data";

const STATUS_TONE: Record<BookingStatus | RequestStatus, string> = {
  Paid: "good",
  "Waiting for payment": "wait",
  "Payment processing": "busy",
  "Under review": "busy",
  "Not confirmed": "off",
  Cancelled: "off",
  Received: "wait",
  "In progress": "busy",
  Closed: "off",
};

export function StatusPill({ status }: { status: BookingStatus | RequestStatus }) {
  return <span className={`dcv-acc-status dcv-acc-status--${STATUS_TONE[status]}`}>{status}</span>;
}

export function PageTitle({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <header className="dcv-acc-title">
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {action}
    </header>
  );
}

export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="dcv-acc-card dcv-acc-empty">
      <h2>{title}</h2>
      <p>{text}</p>
      {children && <div className="dcv-acc-actions">{children}</div>}
    </div>
  );
}

export function ContactCard({ title, text, contact }: { title: string; text: string; contact: MemberContact }) {
  return (
    <section className="dcv-acc-card">
      <h2>{title}</h2>
      <p>{text}</p>
      <ul className="dcv-acc-contact">
        <li>
          <a href={`mailto:${contact.email}`}>
            <Mail size={18} aria-hidden="true" /> {contact.email}
          </a>
        </li>
        {contact.phone && (
          <li>
            <a href={contact.phone.href}>
              <Phone size={18} aria-hidden="true" /> {contact.phone.display}
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}

export const guestsText = (booking: Selection) =>
  GUEST_TYPES.filter(({ key }) => booking[key] > 0)
    .map(({ key, label }) => `${booking[key]} ${label.toLowerCase()}`)
    .join(", ");

export function daysToGo(today: string, start: string): string {
  const days = daysBetween(today, start);
  return days <= 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`;
}

/** One booking; it opens to show how the total was worked out. */
export function BookingCard({ booking, open }: { booking: MemberBooking; open?: boolean }) {
  const experience = EXPERIENCES[booking.pkg];
  const lines = [
    { label: booking.pkg === "gkde" ? `Guests, ${booking.units} days` : "Guests", amount: (booking.base ?? 0) + (booking.discount ?? 0) },
    { label: "Soft opening discount", amount: -(booking.discount ?? 0) },
    { label: "Friday night dinner", amount: booking.fridayFee ?? 0 },
    { label: "Last-minute supplement", amount: booking.lateFee ?? 0 },
  ].filter((line) => line.amount !== 0);

  return (
    <details className="dcv-acc-card dcv-acc-item" open={open}>
      <summary>
        <span className="dcv-acc-item-main">
          <strong>{experience.name}</strong>
          <span>
            {niceDate(booking.start)} – {niceDate(booking.end)}
          </span>
        </span>
        <StatusPill status={booking.status} />
        <span className="dcv-acc-item-total">{booking.total !== null && money(booking.total)}</span>
      </summary>
      <div className="dcv-acc-item-body">
        <dl className="dcv-acc-facts">
          <div>
            <dt>Booking number</dt>
            <dd>{booking.reference}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>{guestsText(booking)}</dd>
          </div>
          <div>
            <dt>Booked on</dt>
            <dd>{niceDate(booking.bookedOn)}</dd>
          </div>
          {booking.hotel && (
            <div>
              <dt>Hotel confirmation number</dt>
              <dd>{booking.hotel}</dd>
            </div>
          )}
        </dl>
        {booking.total === null ? (
          <p className="dcv-notice">{PRICE_TO_CONFIRM}</p>
        ) : (
          <table className="dcv-acc-price">
            <tbody>
              {lines.map((line) => (
                <tr key={line.label}>
                  <th scope="row">{line.label}</th>
                  <td>{money(line.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>{money(booking.total)}</td>
              </tr>
            </tfoot>
          </table>
        )}
        {booking.status === "Waiting for payment" && <p className="dcv-notice">Our team will contact you to arrange payment.</p>}
      </div>
    </details>
  );
}

export function RequestCard({ request }: { request: MemberRequest }) {
  return (
    <details className="dcv-acc-card dcv-acc-item">
      <summary>
        <span className="dcv-acc-item-main">
          <strong>{request.title}</strong>
          <span>
            {request.form} · {niceDate(request.sentOn)}
          </span>
        </span>
        <StatusPill status={request.status} />
      </summary>
      <div className="dcv-acc-item-body">
        <dl className="dcv-acc-facts">
          <div>
            <dt>Request number</dt>
            <dd>{request.code}</dd>
          </div>
          {request.details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}
