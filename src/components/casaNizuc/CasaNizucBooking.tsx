"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { CasaNizucBookingDashboard, CasaNizucBookingEmails } from "./CasaNizucBookingRecords";
import {
  EXPERIENCES,
  FRIDAY_FEE,
  GUEST_TYPES,
  addDays,
  isoDate,
  loadBookings,
  money,
  newReference,
  nextFriday,
  niceDate,
  quote,
  saveBookings,
  type Booking,
  type Experience,
  type Guest,
  type GuestKey,
  type Selection,
} from "./casaNizucBookingRules";

const STEPS = ["Select Experience", "Guest Details", "Payment", "Confirmation"];
const EMPTY_GUEST: Guest = { name: "", email: "", phone: "", hotel: "" };
const NO_GUESTS = { adults: 1, kids: 0, babies: 0, infants: 0 };

const subscribe = () => () => {};

/**
 * The four steps of the client's reservation demo (2026-12-08) in the site's design: experience, guest details, a simulated payment and
 * the confirmation, with the running total beside them. `initial` is the experience of the button the visitor came from.
 */
export function CasaNizucBooking({ initial }: { initial: Experience }) {
  // The visitor's own date: empty on the server, so the dates are only drawn in the browser.
  const today = useSyncExternalStore(subscribe, () => isoDate(new Date()), () => "");
  const [step, setStep] = useState(0);
  const [pkg, setPkg] = useState<Experience>(initial);
  const [gkdeStart, setGkdeStart] = useState("");
  const [gkdeEnd, setGkdeEnd] = useState("");
  const [friday, setFriday] = useState("");
  const [counts, setCounts] = useState(NO_GUESTS);
  const [guest, setGuest] = useState<Guest>(EMPTY_GUEST);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [records, setRecords] = useState<Booking[] | null>(null);
  const endInput = useRef<HTMLInputElement>(null);

  if (!today) return <div className="dcv-bk" aria-busy="true" />;

  const firstFriday = nextFriday(today);
  const start = pkg === "shabbat" ? friday || firstFriday : gkdeStart || firstFriday;
  const end = pkg === "shabbat" ? addDays(start, 2) : gkdeEnd > start ? gkdeEnd : addDays(start, gkdeEnd ? 1 : 2);
  const selection: Selection = { pkg, start, end, ...counts };
  const price = quote(selection, today);
  const experience = EXPERIENCES[pkg];

  const count = (key: GuestKey, change: number) =>
    setCounts((now) => ({ ...now, [key]: Math.max(key === "adults" ? 1 : 0, Math.min(30, now[key] + change)) }));

  const chooseStart = (value: string) => {
    setGkdeStart(value);
    try {
      endInput.current?.showPicker();
    } catch {
      // Not every browser opens the picker by itself.
    }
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
      return goTo(2);
    }
    const record: Booking = {
      ...selection,
      ...price,
      name: guest.name.trim(),
      email: guest.email.trim(),
      phone: guest.phone.trim(),
      hotel: guest.hotel.trim(),
      reference: newReference(),
    };
    saveBookings([record, ...loadBookings()]);
    setBooking(record);
    goTo(3);
  };

  const startAgain = () => {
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

  if (records) {
    return (
      <div className="dcv-bk">
        <CasaNizucBookingDashboard
          bookings={records}
          onBack={() => setRecords(null)}
          onClear={() => {
            saveBookings([]);
            setRecords([]);
          }}
        />
      </div>
    );
  }

  return (
    <div className="dcv-bk">
      <div className="dcv-bk-top">
        <p className="dcv-lp-eyebrow">Casa Nizuc · Interactive Presentation</p>
        <button type="button" className="dcv-link" onClick={() => setRecords(loadBookings())}>
          Hotel Reservations Dashboard ↗
        </button>
      </div>
      <p className="dcv-bk-notice">
        Demonstration only: OPERA verification, FreedomPay checkout, email delivery and hotel records are simulated. No money is charged and no emails are sent.
      </p>

      <ol className="dcv-bk-steps">
        {STEPS.map((label, index) => (
          <li key={label} className={index === step ? "dcv-on" : index < step ? "dcv-done" : undefined} aria-current={index === step ? "step" : undefined}>
            <b>{index + 1}</b>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <div className="dcv-bk-layout">
        <form className="dcv-lp-box" onSubmit={submit} noValidate>
          {step === 0 && (
            <>
              <p className="dcv-lp-eyebrow">Casa Nizuc Experiences</p>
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
                  <p>
                    Choose your start and end dates. The end date is exclusive. Any booking that includes Friday adds a one-time Shabbat dinner supplement of {money(FRIDAY_FEE.adults)} per adult and{" "}
                    {money(FRIDAY_FEE.kids)} per child ages 4 to 12 (no supplement under age 4).
                  </p>
                  <div className="dcv-formgrid dcv-bk-fields">
                    <label className="dcv-field-label">
                      Start date
                      <input type="date" min={today} value={start} onChange={(event) => chooseStart(event.target.value)} />
                    </label>
                    <label className="dcv-field-label">
                      End date (exclusive)
                      <input ref={endInput} type="date" min={addDays(start, 1)} value={end} onChange={(event) => setGkdeEnd(event.target.value)} />
                    </label>
                  </div>
                </>
              ) : (
                <>
                  <p>Friday check-in and Sunday check-out, exactly two nights. Only Fridays are selectable.</p>
                  <label className="dcv-field-label dcv-bk-fields">
                    Weekend
                    <select value={start} onChange={(event) => setFriday(event.target.value)}>
                      {Array.from({ length: 52 }, (_, week) => addDays(firstFriday, week * 7)).map((day) => (
                        <option key={day} value={day}>
                          {niceDate(day)} to {niceDate(addDays(day, 2))}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}

              <h3 className="dcv-bk-heading">Number of guests</h3>
              <div className="dcv-bk-guests">
                {GUEST_TYPES.map(({ key, label, ages }) => (
                  <div key={key}>
                    <p>
                      <strong>{label}</strong>
                      <small>
                        {ages} · {experience.rates[key] ? `${money(experience.rates[key])} ${experience.per}` : "Complimentary"}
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
              <p className="dcv-bk-fine">
                Enjoy a more seamless and personalized resort experience. Preferred seating is subject to availability.
                <br />
                Demo only: hotel confirmation numbers are not verified against OPERA. You can continue without entering a number.
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <p className="dcv-lp-eyebrow">Secure Payment Demonstration</p>
              <h2 className="dcv-bk-title">FreedomPay Checkout</h2>
              <p className="dcv-bk-notice">This is a simulated FreedomPay payment screen. Do not enter real card information. The demo does not connect to FreedomPay or charge a card.</p>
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
                <input value="Demo card payment · No card details required" readOnly />
              </label>
              <p className="dcv-bk-fine">Click the button below to simulate a successful authorized payment and generate an experience reservation number.</p>
            </>
          )}

          {step === 3 && booking && (
            <>
              <p className="dcv-lp-eyebrow">Reservation Confirmation</p>
              <h2 className="dcv-bk-title">Booking Demonstration Complete</h2>
              <p className="dcv-bk-success">
                <CheckCircle2 size={22} aria-hidden="true" /> Simulated payment successful
              </p>
              <p>
                Experience confirmation number: <strong>{booking.reference}</strong>
                <br />
                Hotel confirmation: {booking.hotel ? `${booking.hotel} (provided by guest, unverified)` : "Not provided"}
              </p>
              <p className="dcv-bk-notice">Two confirmation email previews are shown below. No emails are sent in this demonstration.</p>
              <CasaNizucBookingEmails booking={booking} />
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
                <button key="next" type="submit" className="dcv-btn">
                  {["Continue to Guest Details →", "Continue to Payment →", "Simulate successful payment ✓"][step]}
                </button>
              </>
            )}
          </div>
        </form>

        <Summary booking={booking ?? { ...selection, ...price }} />
      </div>
    </div>
  );
}

function Summary({ booking }: { booking: Omit<Booking, keyof Guest | "reference"> }) {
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
              <dd>{experience.rates[key] ? money(booking[key] * experience.rates[key] * booking.units) : "Complimentary"}</dd>
            </div>
          ))}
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
        </dl>
        <p className="dcv-bk-fine">
          {gkde
            ? `GKDE bookings including Friday add a one-time Shabbat dinner supplement of ${money(FRIDAY_FEE.adults)} per adult and ${money(FRIDAY_FEE.kids)} per child (4 to 12).`
            : "Shabbat rates cover the full Friday to Sunday package, not per day."}{" "}
          {booking.lateFee > 0 ? "A 15% last-minute supplement applies because the experience starts within three calendar days of booking." : "No last-minute booking supplement applies."}
        </p>
        <p className="dcv-bk-notice">All prices are configured demo rates. Taxes and any other applicable charges are not included.</p>
      </div>
    </aside>
  );
}
