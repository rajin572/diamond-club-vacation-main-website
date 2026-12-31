"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { CardPaymentSettings, PaymentState } from "@/service/PaymentService/payment.types";
import { CardPaymentStep } from "./CardPaymentStep";
import { CasaNizucDatePicker } from "./CasaNizucDatePicker";
import { CasaNizucWeekendSelect } from "./CasaNizucWeekendSelect";
import { PaymentSiteStep, type SolaApproval } from "./PaymentSiteStep";
import {
  EXPERIENCES,
  FRIDAY_FEE,
  GUEST_TYPES,
  addDays,
  isoDate,
  money,
  nextFriday,
  niceDate,
  quote,
  type Booking,
  type Experience,
  type Guest,
  type GuestKey,
  type PricedGuest,
  type Rates,
  type Selection,
} from "./casaNizucBookingRules";

/** The notes under the total (client 2026-12-09): this one for Shabbat, "GKDE Over Shabbat" for GKDE. They replaced the old notes and their last-minute sentence. */
const SHABBAT_INCLUDES =
  "Your Shabbat package includes Friday night dinner, Shabbat morning breakfast, Shabbat lunch, and a grab-and-go Seudah Shlishit box on Saturday afternoon. Saturday night dinner is not included.";
const GKDE_OVER_SHABBAT = `When your GKDE booking includes Friday night, you’ll enjoy the full Shabbat Experience, Saturday night dinner, and all your regular GKDE dining benefits. A one-time Shabbat supplement of $${FRIDAY_FEE.adults} per adult and $${FRIDAY_FEE.kids} per child ages 4–12 applies.`;

const STEPS = ["Select Experience", "Guest Details", "Payment", "Confirmation"];
const EMPTY_GUEST: Guest = { name: "", email: "", phone: "", hotel: "" };
const NO_GUESTS = { adults: 1, kids: 0, babies: 0, infants: 0 };

const subscribe = () => () => {};

/** The saved booking that waits for its card payment, so a reload of the tab comes back to it. Never anything of the card. */
const TO_PAY_KEY = "casa-nizuc-booking-to-pay";

function readBookingToPay(): Booking | null {
  try {
    return JSON.parse(sessionStorage.getItem(TO_PAY_KEY) ?? "null");
  } catch {
    return null;
  }
}

function keepBookingToPay(booking: Booking | null) {
  try {
    if (booking) sessionStorage.setItem(TO_PAY_KEY, JSON.stringify(booking));
    else sessionStorage.removeItem(TO_PAY_KEY);
  } catch {
    // Storage is blocked in this browser: only the return after a reload is lost
  }
}

interface CasaNizucBookingProps {
  initial: Experience;
  rates: Rates;
  offer: boolean;
  /** Null while card payment is off: the team arranges the payment. */
  cardPayment: CardPaymentSettings | null;
  /** The client's own payment page at Sola, shown in step 3 (SOLA_PAYMENT_SITE_URL). With null our own card fields are used. */
  paymentSite: string | null;
}

/**
 * The four steps of the client's reservation design (2026-12-08): experience, guest details, payment and the confirmation, with the running
 * total beside them. Submitting sends the request to /api/experience-booking, which emails the Casa Nizuc team and the guest; the team
 * reaches out for the payment (client 2026-12-09). `initial` is the experience of the button the visitor came from; `rates` are the prices
 * of the Shabbat and GKDE pages and `offer` says whether their soft opening discount is on.
 * The booking is sent at the end of step 2, and step 3 pays it: on the client's Sola page (`paymentSite`), or else with our own card fields
 * (`cardPayment`). With neither, step 3 sends the booking and the team arranges the payment.
 */
export function CasaNizucBooking(props: CasaNizucBookingProps) {
  // The visitor's own date: empty on the server, so the steps are only drawn in the browser.
  const today = useSyncExternalStore(subscribe, () => isoDate(new Date()), () => "");
  return today ? <BookingSteps {...props} today={today} /> : <div className="dcv-bk" aria-busy="true" />;
}

function BookingSteps({ initial, rates, offer, cardPayment, paymentSite, today }: CasaNizucBookingProps & { today: string }) {
  const [booking, setBooking] = useState<Booking | null>(() => (cardPayment ? readBookingToPay() : null));
  const [step, setStep] = useState(booking ? 2 : 0);
  /** What the card payment came to, for the confirmation. */
  const [payment, setPayment] = useState<PaymentState | null>(null);
  /** The guest saw another price than the server worked out: the team confirms it, so no total is shown. */
  const [isPriceToConfirm, setIsPriceToConfirm] = useState(false);
  /** What the payment on the client's Sola page came to. "other-amount" is approved too, but the team has to look at it. */
  const [sitePayment, setSitePayment] = useState<"approved" | "other-amount" | null>(null);
  /** The guest gets the confirmation email only after the payment (see /api/experience-booking). "waiting": not sent yet, or it failed. */
  const [guestEmail, setGuestEmail] = useState<"sent" | "waiting">("sent");
  const [pkg, setPkg] = useState<Experience>(initial);
  const [gkdeStart, setGkdeStart] = useState("");
  const [gkdeEnd, setGkdeEnd] = useState("");
  const [friday, setFriday] = useState("");
  const [counts, setCounts] = useState(NO_GUESTS);
  const [guest, setGuest] = useState<Guest>(EMPTY_GUEST);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  // The calendar that is open: choosing the start date opens the end date's one.
  const [calendar, setCalendar] = useState<"start" | "end" | null>(null);

  const firstFriday = nextFriday(today);
  const start = pkg === "shabbat" ? friday || firstFriday : gkdeStart || firstFriday;
  const end = pkg === "shabbat" ? addDays(start, 2) : gkdeEnd > start ? gkdeEnd : addDays(start, gkdeEnd ? 1 : 2);
  const selection: Selection = { pkg, start, end, ...counts };
  const price = quote(selection, today, rates, offer);
  const experience = EXPERIENCES[pkg];

  const count = (key: GuestKey, change: number) =>
    setCounts((now) => ({ ...now, [key]: Math.max(key === "adults" ? 1 : 0, Math.min(30, now[key] + change)) }));

  const chooseStart = (value: string) => {
    setGkdeStart(value);
    setCalendar("end");
  };

  const goTo = (next: number) => {
    setError("");
    setStep(next);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step === 0) {
      if (start < today || price.units < 1) return setError("Please select valid future dates.");
      return goTo(1);
    }
    if (step === 1) {
      if (!guest.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email.trim())) return setError("Please enter a full name and a valid email address.");
      // Only a saved booking can be paid by card
      if (cardPayment || paymentSite) return void send();
      return goTo(2);
    }
    void send();
  };

  /** Sends the booking: the server emails the team and the guest, and makes the reference. */
  const send = async () => {
    if (sending) return;
    setSending(true);
    setError("");
    const details = { name: guest.name.trim(), email: guest.email.trim(), phone: guest.phone.trim(), hotel: guest.hotel.trim() };
    try {
      const response = await fetch("/api/experience-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `total` is what the guest saw: the server works out its own and compares
        body: JSON.stringify({ pkg, start, end, bookedOn: today, ...counts, ...details, total: price.total }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || !body?.reference) throw new Error(body?.error ?? "We could not send your request. Please try again.");
      const saved: Booking = { ...selection, ...price, ...details, reference: body.reference };
      const hasOtherPrice = body.priceToConfirm === true;
      setGuestEmail(body.emailsAfterPayment ? "waiting" : "sent");
      const canPayByCard = (cardPayment !== null || paymentSite !== null) && !hasOtherPrice;
      setBooking(saved);
      setIsPriceToConfirm(hasOtherPrice);
      // Sola's page would ask for the payment again after a reload, also when it is already paid
      if (canPayByCard && !paymentSite) keepBookingToPay(saved);
      goTo(canPayByCard ? 2 : 3);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not send your request. Please try again.");
    } finally {
      setSending(false);
    }
  };

  /** The end of the card payment. `null`: it was switched off in the meantime, so the team arranges the payment. */
  const finishPayment = (state: PaymentState | null) => {
    setPayment(state);
    // An unclear payment stays, so a reload asks for its state again
    if (!state || state.status === "paid") keepBookingToPay(null);
    goTo(3);
  };

  /** The client's Sola page approved the card. */
  const finishSitePayment = async (paid: Booking, { amount, solaReference }: SolaApproval) => {
    const isFullAmount = amount === paid.total;
    setSitePayment(isFullAmount ? "approved" : "other-amount");
    goTo(3);
    if (guestEmail === "sent" || !isFullAmount) return;
    const { pkg, start, end, adults, kids, babies, infants, name, email, phone, hotel, reference } = paid;
    try {
      const response = await fetch("/api/experience-booking/paid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pkg, start, end, bookedOn: today, adults, kids, babies, infants, name, email, phone, hotel, reference, amount, solaReference }),
        // Goes on when the guest closes the page now
        keepalive: true,
      });
      if ((await response.json()).ok) setGuestEmail("sent");
    } catch {
      // The payment is done and the team has the booking: the page only does not promise an email
    }
  };

  const startAgain = () => {
    setSitePayment(null);
    keepBookingToPay(null);
    setPayment(null);
    setIsPriceToConfirm(false);
    setCounts(NO_GUESTS);
    setGuest((now) => ({ ...now, hotel: "" }));
    setBooking(null);
    goTo(0);
  };

  const guestField = (key: keyof Guest) => ({
    name: key,
    value: guest[key],
    onChange: (event: { target: { value: string } }) => setGuest((now) => ({ ...now, [key]: event.target.value })),
  });

  return (
    <div className="dcv-bk">
      <ol className="dcv-bk-steps">
        {STEPS.map((label, index) => (
          <li key={label} className={index === step ? "dcv-on" : index < step ? "dcv-done" : undefined} aria-current={index === step ? "step" : undefined}>
            <b>{index + 1}</b>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <div className="dcv-bk-layout">
        {step === 2 && paymentSite && booking ? (
          <PaymentSiteStep
            booking={booking}
            siteUrl={paymentSite}
            onApproved={(approval) => void finishSitePayment(booking, approval)}
            onStartAgain={startAgain}
          />
        ) : step === 2 && cardPayment && booking ? (
          <CardPaymentStep booking={booking} settings={cardPayment} onEnd={finishPayment} onStartAgain={startAgain} />
        ) : (
        <form className="dcv-lp-box" onSubmit={submit} noValidate>
          {step === 0 && (
            <>
              <p className="dcv-lp-eyebrow">Casa Nizuc</p>
              <h2 className="dcv-bk-title">Select Your Experience</h2>
              <div className="dcv-bk-packages">
                {(Object.keys(EXPERIENCES) as Experience[]).map((key) => (
                  <button key={key} type="button" aria-pressed={pkg === key} onClick={() => setPkg(key)}>
                    <strong>
                      {EXPERIENCES[key].name}
                      {key === "gkde" ? " (GKDE)" : ""}
                    </strong>
                    <span>{EXPERIENCES[key].text}</span>
                  </button>
                ))}
              </div>

              <h3 className="dcv-bk-heading">{pkg === "gkde" ? "GKDE dates" : "Shabbat weekend"}</h3>
              {pkg === "gkde" ? (
                <>
                  <div className="dcv-formgrid dcv-bk-fields">
                    <CasaNizucDatePicker label="Start date" value={start} min={today} today={today} open={calendar === "start"} onOpenChange={(open) => setCalendar(open ? "start" : null)} onChange={chooseStart} />
                    <CasaNizucDatePicker
                      label="End date (exclusive)"
                      value={end}
                      min={addDays(start, 1)}
                      today={today}
                      open={calendar === "end"}
                      onOpenChange={(open) => setCalendar(open ? "end" : null)}
                      onChange={setGkdeEnd}
                    />
                  </div>
                </>
              ) : (
                <>
                  <CasaNizucWeekendSelect
                    label="Weekend"
                    value={start}
                    onChange={setFriday}
                    options={Array.from({ length: 52 }, (_, week) => addDays(firstFriday, week * 7)).map((day) => ({ value: day, from: niceDate(day), to: niceDate(addDays(day, 2)) }))}
                  />
                </>
              )}

              <h3 className="dcv-bk-heading">Number of guests</h3>
              <div className="dcv-bk-guests">
                {GUEST_TYPES.map(({ key, label, ages }) => (
                  <div key={key}>
                    <p>
                      <strong>{label}</strong>
                      <small>
                        {ages} · {key === "infants" ? "Complimentary" : <Price rate={rates[pkg][key]} offer={offer} per={experience.per} />}
                      </small>
                    </p>
                    <div className="dcv-bk-counter">
                      <button type="button" aria-label={`One ${label.toLowerCase()} less`} onClick={() => count(key, -1)}>
                        −
                      </button>
                      <b aria-live="polite">{counts[key]}</b>
                      <button type="button" aria-label={`One ${label.toLowerCase()} more`} onClick={() => count(key, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <p className="dcv-lp-eyebrow">Guest Details</p>
              <h2 className="dcv-bk-title">Who&apos;s Joining Us?</h2>
              <div className="dcv-formgrid">
                <label className="dcv-field-label">
                  Guest full name *
                  <input autoComplete="name" placeholder="Full name" {...guestField("name")} />
                </label>
                <label className="dcv-field-label">
                  Email address *
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...guestField("email")} />
                </label>
                <label className="dcv-field-label">
                  Telephone
                  <input type="tel" autoComplete="tel" placeholder="Optional" {...guestField("phone")} />
                </label>
              </div>
              <h3 className="dcv-bk-heading">Let Us Personalize Your Dining Experience</h3>
              <p>
                Already staying at Casa Nizuc? Enter your hotel confirmation number to connect your dining reservations with your stay, helping our team personalize your experience and accommodate your
                preferred dining arrangements and seating whenever possible.
              </p>
              <label className="dcv-field-label dcv-bk-fields">
                Hotel confirmation number (optional)
                <input placeholder="Enter hotel confirmation number" {...guestField("hotel")} />
              </label>
            </>
          )}

          {step === 2 && (
            <>
              {/* Client 2026-12-09: only "Stripe Payment" (it was "Secure Payment Demonstration" above "FreedomPay Checkout") */}
              <h2 className="dcv-bk-title">Stripe Payment</h2>
              <h3 className="dcv-bk-heading">Payment summary</h3>
              <p>
                <strong>{experience.name}</strong>
                <br />
                {niceDate(start)} to {niceDate(end)}
                <br />
                {guest.name} · {guest.email}
              </p>
              <p className="dcv-bk-amount">{money(price.total)}</p>
              <label className="dcv-field-label dcv-bk-fields">
                Payment method
                <input value="Once submitted, our team will contact you to arrange payment" readOnly />
              </label>
            </>
          )}

          {step === 3 && booking && (
            <>
              <p className="dcv-lp-eyebrow">Reservation Confirmation</p>
              <h2 className="dcv-bk-title">{payment?.status === "paid" || sitePayment === "approved" ? "Payment Received" : "Request Received"}</h2>
              <p>
                Booking reference: <strong>{booking.reference}</strong>
                {booking.hotel && (
                  <>
                    <br />
                    Hotel confirmation number: {booking.hotel}
                  </>
                )}
              </p>
              <p>
                Thank you{booking.name.split(/\s+/)[0] ? `, ${booking.name.split(/\s+/)[0]}` : ""}.{" "}
                {guestEmail === "sent" && (
                  <>
                    A confirmation was sent to <strong>{booking.email}</strong>.
                  </>
                )}
              </p>
              {payment?.message && <p role="status">{payment.message}</p>}
              {sitePayment === "approved" && <p>Your payment was received. Thank you.</p>}
              {sitePayment === "other-amount" && <p>Our team will check your payment and confirm your booking.</p>}
              {isPriceToConfirm && <p>Our team will confirm the price with you before any payment.</p>}
            </>
          )}

          {error && (
            <p role="alert" className="dcv-bk-error">
              {error}
            </p>
          )}

          <div className="dcv-bk-actions">
            {step === 3 ? (
              <>
                <button key="again" type="button" className="dcv-btn dcv-btn--ghost" onClick={startAgain}>
                  Start another booking
                </button>
                <button key="print" type="button" className="dcv-btn" onClick={() => window.print()}>
                  Print confirmation
                </button>
              </>
            ) : (
              <>
                {step > 0 ? (
                  <button key="back" type="button" className="dcv-btn dcv-btn--ghost" onClick={() => goTo(step - 1)}>
                    ← Back
                  </button>
                ) : (
                  <span />
                )}
                <button key="next" type="submit" className="dcv-btn" disabled={sending}>
                  {sending ? "Sending..." : ["Continue to Guest Details →", "Continue to Payment →", "Submit"][step]}
                </button>
              </>
            )}
          </div>
        </form>
        )}

        <Summary booking={booking ?? { ...selection, ...price }} rates={rates} offer={offer} isPriceToConfirm={isPriceToConfirm} />
      </div>
    </div>
  );
}

/** "$287.50 $250.00 per package": the list price struck through while the soft opening offer is on. */
function Price({ rate, offer, per }: { rate: { price: number; was: number }; offer: boolean; per: string }) {
  return (
    <>
      {offer && rate.was !== rate.price && (
        <>
          <s>{money(rate.was)}</s>{" "}
        </>
      )}
      {money(rate.price)} {per}
    </>
  );
}

interface SummaryProps {
  booking: Omit<Booking, keyof Guest | "reference">;
  rates: Rates;
  offer: boolean;
  /** Leaves every amount out. */
  isPriceToConfirm: boolean;
}

function Summary({ booking, rates, offer, isPriceToConfirm }: SummaryProps) {
  const experience = EXPERIENCES[booking.pkg];
  const gkde = booking.pkg === "gkde";

  return (
    <aside className="dcv-bk-summary" aria-label="Your selection">
      <p className="dcv-bk-summaryhead">Your selection · {experience.short}</p>
      <div className="dcv-bk-summarybody">
        <h3>{experience.name}</h3>
        <p className="dcv-bk-fine">
          {niceDate(booking.start)} to {niceDate(booking.end)}
          <br />
          {gkde ? `${booking.units} dining ${booking.units === 1 ? "day" : "days"}` : "Friday to Sunday · 2 nights"}
        </p>
        <dl>
          {GUEST_TYPES.map(({ key, label, ages }) => (
            <div key={key}>
              <dt>
                {booking[key]} {label} ({ages.replace("Ages ", "")})
              </dt>
              <dd>{isPriceToConfirm ? "" : key === "infants" ? "Complimentary" : money(booking[key] * (offer ? rates[booking.pkg][key as PricedGuest].was : rates[booking.pkg][key as PricedGuest].price) * booking.units)}</dd>
            </div>
          ))}
          {!isPriceToConfirm && (
            <>
              {(booking.discount ?? 0) > 0 && (
                <div className="dcv-bk-discount">
                  <dt>Soft opening discount (15%)</dt>
                  <dd>−{money(booking.discount)}</dd>
                </div>
              )}
              {booking.fridayFee > 0 && (
                <div>
                  <dt>Shabbat dinner supplement</dt>
                  <dd>{money(booking.fridayFee)}</dd>
                </div>
              )}
              {booking.lateFee > 0 && (
                <div>
                  <dt>Last-minute booking supplement (15%)</dt>
                  <dd>{money(booking.lateFee)}</dd>
                </div>
              )}
              <div className="dcv-bk-total">
                <dt>Total (USD)</dt>
                <dd>{money(booking.total)}</dd>
              </div>
            </>
          )}
        </dl>
        <p className="dcv-bk-fine">
          {gkde
            ? GKDE_OVER_SHABBAT
            : SHABBAT_INCLUDES}
        </p>
        {!isPriceToConfirm && <p className="dcv-bk-notice">Price includes taxes and service fee</p>}
      </div>
    </aside>
  );
}
