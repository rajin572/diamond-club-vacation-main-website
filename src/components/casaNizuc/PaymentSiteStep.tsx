"use client";

import { EXPERIENCES, money, niceDate, type Booking } from "./casaNizucBookingRules";

interface PaymentSiteStepProps {
  /** Already sent to the team, so the reference on Sola's page leads to it. */
  booking: Booking;
  /** The client's own payment page at Sola (PaymentSITE), such as https://secure.cardknox.com/name. */
  siteUrl: string;
  onEnd: () => void;
  onStartAgain: () => void;
}

/**
 * Step 3 of the booking with the client's Sola page in an iframe. The website cannot see what happens in it, so it never says that a booking is paid:
 * the team compares the payment (the reference is its invoice number) with the booking, the amount too, because it is part of the address.
 */
export function PaymentSiteStep({ booking, siteUrl, onEnd, onStartAgain }: PaymentSiteStepProps) {
  // Only the amount and the reference: nothing about the guest belongs in an address
  const address = `${siteUrl}?${new URLSearchParams({ xAmount: booking.total.toFixed(2), xInvoice: booking.reference })}`;

  return (
    <div className="dcv-lp-box">
      <h2 className="dcv-bk-title">Payment</h2>
      <h3 className="dcv-bk-heading">Payment summary</h3>
      <p>
        <strong>{EXPERIENCES[booking.pkg].name}</strong>
        <br />
        {niceDate(booking.start)} to {niceDate(booking.end)}
        <br />
        {booking.name} · {booking.email}
        <br />
        Booking reference: <strong>{booking.reference}</strong>
      </p>
      <p className="dcv-bk-amount">{money(booking.total)}</p>
      <iframe className="dcv-bk-paymentsite" title="Secure payment form" src={address} />
      <p>After the payment is completed in the form above, press the button below.</p>
      <div className="dcv-bk-actions">
        <button type="button" className="dcv-btn dcv-btn--ghost" onClick={onStartAgain}>
          Start another booking
        </button>
        <button type="button" className="dcv-btn" onClick={onEnd}>
          I have completed the payment
        </button>
      </div>
    </div>
  );
}
