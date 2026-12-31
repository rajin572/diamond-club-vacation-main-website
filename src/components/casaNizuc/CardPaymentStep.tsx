"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { runAction, type ApiResult } from "@/lib/api-result";
import { getPaymentState, payBooking } from "@/service/PaymentService/PaymentServiceApi";
import type { CardPaymentSettings, CardTokens, PaymentState } from "@/service/PaymentService/payment.types";
import { EXPERIENCES, money, niceDate, type Booking } from "./casaNizucBookingRules";
import { SolaCardFields, type SolaCardHandle } from "./SolaCardFields";

const UNCLEAR = "We could not confirm your payment yet. Please do not pay again. Press \"Check again\", or contact us.";

interface CardPaymentStepProps {
  /** Already saved by the server: only its reference and email are sent, the price is the saved one. */
  booking: Booking;
  settings: CardPaymentSettings;
  /** Paid, or in the hands of the team. `null` when card payment was switched off in the meantime. */
  onEnd: (state: PaymentState | null) => void;
  onStartAgain: () => void;
}

/** Step 3 of the booking with card payment. It asks for the state first, also after a reload, and never sends a payment again by itself. */
export function CardPaymentStep({ booking, settings, onEnd, onStartAgain }: CardPaymentStepProps) {
  const { reference, email } = booking;
  const router = useRouter();
  const card = useRef<SolaCardHandle>(null);
  /** Changes at once. A state would let a fast double click through. */
  const isBusy = useRef(false);
  const [state, setState] = useState<PaymentState | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  /** A payment was sent and no clear answer came. Only the state of the booking may end this. */
  const [isUnclear, setIsUnclear] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [error, setError] = useState("");

  const show = (next: PaymentState) => {
    setState(next);
    setIsUnclear(false);
    if (["paid", "processing", "review"].includes(next.status)) onEnd(next);
  };

  const askState = () => runAction(() => getPaymentState({ reference, email }));

  const applyState = (result: ApiResult<PaymentState>) => {
    if (result.success) return show(result.data);
    if (result.status === 403) return onEnd(null);
    setError(result.message);
  };

  useEffect(() => {
    void askState().then(applyState);
    // Once for each booking
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference, email]);

  const checkAgain = () => {
    setError("");
    void askState().then(applyState);
  };

  const pay = async (total: number) => {
    let tokens: CardTokens;
    try {
      tokens = await card.current!.tokenize();
    } catch (problem) {
      return setError(problem instanceof Error ? problem.message : "Please check your card details.");
    }
    const result = await runAction(() => payBooking({ reference, email, total, termsVersion: settings.termsVersion, card: tokens }));
    card.current?.clearCvv();
    if (result.success) {
      if (result.data.status === "declined") setError(result.data.message);
      return show(result.data);
    }
    // No answer, or a server error: nobody knows how far the payment came
    if (result.status === 0 || result.status >= 500) return setIsUnclear(true);
    if (result.status === 403) return onEnd(null);
    setError(result.message);
    if (result.status === 409) {
      // Another total, new terms, or a booking that can no longer be paid: load both again
      setHasAcceptedTerms(false);
      router.refresh();
      applyState(await askState());
      setError(result.message);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (isBusy.current || !state?.canPay || state.total === null) return;
    if (!hasAcceptedTerms) return setError("Please accept the booking terms.");
    isBusy.current = true;
    setIsPaying(true);
    setError("");
    await pay(state.total);
    isBusy.current = false;
    setIsPaying(false);
  };

  const canPay = !isUnclear && state?.canPay && state.total !== null;

  return (
    <form className="dcv-lp-box" onSubmit={submit} noValidate>
      <h2 className="dcv-bk-title">Payment</h2>
      <h3 className="dcv-bk-heading">Payment summary</h3>
      <p>
        <strong>{EXPERIENCES[booking.pkg].name}</strong>
        <br />
        {niceDate(booking.start)} to {niceDate(booking.end)}
        <br />
        {booking.name} · {email}
        <br />
        Booking reference: <strong>{reference}</strong>
      </p>
      {canPay && (
        <>
          <p className="dcv-bk-amount">{money(state.total!)}</p>
          <SolaCardFields ref={card} iFieldsKey={settings.iFieldsKey} />
          <label className="dcv-bk-terms">
            <input type="checkbox" checked={hasAcceptedTerms} onChange={(event) => setHasAcceptedTerms(event.target.checked)} />
            <span>
              I agree to the{" "}
              <a href={settings.termsUrl} target="_blank" rel="noopener">
                booking and cancellation terms
              </a>
            </span>
          </label>
        </>
      )}
      {isUnclear && <p role="alert">{UNCLEAR}</p>}
      {!isUnclear && state && !state.canPay && <p role="status">{state.message}</p>}
      {!state && !error && <p role="status">Loading...</p>}

      {error && (
        <p role="alert" className="dcv-bk-error">
          {error}
        </p>
      )}

      <div className="dcv-bk-actions">
        {/* The saved booking cannot be changed any more. A new one leaves it waiting for its payment, until the office cancels it. */}
        <button key="again" type="button" className="dcv-btn dcv-btn--ghost" onClick={onStartAgain} disabled={isPaying}>
          Start another booking
        </button>
        {canPay ? (
          <button key="pay" type="submit" className="dcv-btn" disabled={isPaying}>
            {isPaying ? "Paying. Please wait..." : `Pay ${money(state.total!)}`}
          </button>
        ) : (
          (isUnclear || error) && (
            <button key="check" type="button" className="dcv-btn" onClick={checkAgain}>
              Check again
            </button>
          )
        )}
      </div>
    </form>
  );
}
