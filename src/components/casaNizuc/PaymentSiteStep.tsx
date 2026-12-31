"use client";

import type { SyntheticEvent } from "react";
import { EXPERIENCES, money, niceDate, type Booking } from "./casaNizucBookingRules";

/** A file in `public`, so nothing of our server runs for it: Sola adds its answer to the address, with parts of the card. Never store or log it. */
const APPROVED_PATH = "/payment-approved.html";

/** All that we use of Sola's answer: nothing of the card. */
export interface SolaApproval {
  amount: number;
  solaReference: string;
}

interface PaymentSiteStepProps {
  /** Already sent to the team, so the reference on Sola's page leads to it. */
  booking: Booking;
  /** The client's own payment page at Sola (PaymentSITE), such as https://secure.cardknox.com/name. */
  siteUrl: string;
  /** Sola approved the card. */
  onApproved: (approval: SolaApproval) => void;
  onStartAgain: () => void;
}

/**
 * Step 3 of the booking with the client's Sola page in an iframe. After an approved payment Sola opens APPROVED_PATH in the iframe, and only that goes
 * on to the confirmation; after a declined one the guest stays on Sola's page and can try again. This is only for the screen of the guest: the team
 * still compares the payment (the reference is its invoice number) and its amount with the booking, because both are part of an address.
 */
export function PaymentSiteStep({ booking, siteUrl, onApproved, onStartAgain }: PaymentSiteStepProps) {
  // Only the amount and the reference: nothing about the guest belongs in an address
  const query = new URLSearchParams({
    xAmount: booking.total.toFixed(2),
    xInvoice: booking.reference,
    xRedirectURL: window.location.origin + APPROVED_PATH,
  });

  const onLoad = (event: SyntheticEvent<HTMLIFrameElement>) => {
    let address: Location | undefined;
    try {
      address = event.currentTarget.contentWindow?.location;
      if (address?.pathname !== APPROVED_PATH) return;
    } catch {
      return; // Still Sola's page: the browser does not let us look into it
    }
    const answer = new URLSearchParams(address.search);
    if (answer.get("xResult") !== "A") return;
    onApproved({ amount: Number(answer.get("xAuthAmount")), solaReference: answer.get("xRefNum") ?? "" });
  };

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
      <p>Your booking is confirmed after the payment. The confirmation opens by itself when your card is approved.</p>
      <iframe className="dcv-bk-paymentsite" title="Secure payment form" src={`${siteUrl}?${query}`} onLoad={onLoad} />
      <div className="dcv-bk-actions">
        <button type="button" className="dcv-btn dcv-btn--ghost" onClick={onStartAgain}>
          Start another booking
        </button>
      </div>
    </div>
  );
}
