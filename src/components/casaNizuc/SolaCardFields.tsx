"use client";

import Script from "next/script";
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import type { CardTokens } from "@/service/PaymentService/payment.types";

// The card number and the CVV are typed into iframes of Sola, so they never touch this website.
// The current stable version: https://cdn.cardknox.com/ifields/versions.htm
const IFIELDS = "https://cdn.cardknox.com/ifields/3.5.2607.1401";
/** The key of a backend on a developer's computer. Sola's real fields do not work with it, so a list of test cards is shown instead. */
const LOCAL_KEY = "placeholder-for-this-computer-only";
const TEST_CARDS = ["approved", "declined", "error", "lost", "silent"];

declare global {
  interface Window {
    setAccount(key: string, softwareName: string, softwareVersion: string): void;
    getTokens(onSuccess: () => void, onError: () => void, timeoutMs?: number): void;
    setIfieldStyle(field: string, style: Record<string, string>): void;
    enableAutoFormatting(separator?: string): void;
    clearIfield(field: string): void;
  }
}

export interface SolaCardHandle {
  /** Turns the typed card into tokens for one use. Fails with a text for the guest. */
  tokenize(): Promise<CardTokens>;
  /** After a try: the tokens are used up, and the CVV has to be typed again. */
  clearCvv(): void;
}

const FRAME_TEXT = {
  width: "100%",
  height: "48px",
  border: "0",
  outline: "none",
  padding: "0 15px",
  "box-sizing": "border-box",
  "font-size": "16px",
  "font-family": "Arial, sans-serif",
  color: "#161616",
};

export function SolaCardFields({ iFieldsKey, ref }: { iFieldsKey: string; ref: Ref<SolaCardHandle> }) {
  const cardToken = useRef<HTMLInputElement>(null);
  const cvvToken = useRef<HTMLInputElement>(null);
  const sdkError = useRef<HTMLLabelElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [exp, setExp] = useState("");
  const [name, setName] = useState("");
  const [zip, setZip] = useState("");
  const [testCard, setTestCard] = useState(TEST_CARDS[0]);
  const isLocal = process.env.NODE_ENV !== "production" && iFieldsKey === LOCAL_KEY;

  useImperativeHandle(ref, () => ({
    tokenize: () =>
      new Promise<CardTokens>((resolve, reject) => {
        const digits = exp.replace(/\D/g, "");
        const month = Number(digits.slice(0, 2));
        // The first day after the card has ended
        const end = new Date(2000 + Number(digits.slice(2)), month, 1);
        if (!isReady && !isLocal) return reject(new Error("The card form is still loading. Please try again in a moment."));
        if (!name.trim()) return reject(new Error("Please enter the name on the card."));
        if (digits.length !== 4 || month < 1 || month > 12 || end <= new Date()) return reject(new Error("Please enter a valid expiration date."));
        if (!zip.trim()) return reject(new Error("Please enter the billing ZIP or postal code."));
        const rest = { exp: digits, name: name.trim(), zip: zip.trim() };
        if (isLocal) return resolve({ cardToken: `fake-${testCard}`, cvvToken: "fake-cvv", ...rest });
        window.getTokens(
          () => resolve({ cardToken: cardToken.current!.value, cvvToken: cvvToken.current!.value, ...rest }),
          () => {
            // Sola writes one sentence for each field, often the same one twice
            const sentences = new Set((sdkError.current?.textContent ?? "").split(".").map((text) => text.trim()).filter(Boolean));
            reject(new Error(sentences.size ? `${[...sentences].join(". ")}.` : "Please check your card number and security code."));
          },
          30_000
        );
      }),
    clearCvv: () => {
      if (!isLocal) window.clearIfield?.("cvv");
    },
  }));

  return (
    <div className="dcv-formgrid dcv-bk-fields">
      <label className="dcv-field-label dcv-wide">
        Name on card *
        <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="cc-name" maxLength={100} />
      </label>
      {isLocal ? (
        <label className="dcv-field-label dcv-wide">
          Test card (only on your computer)
          <select value={testCard} onChange={(event) => setTestCard(event.target.value)}>
            {TEST_CARDS.map((card) => (
              <option key={card}>{card}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <div className="dcv-field-label">
            Card number *
            <iframe className="dcv-bk-cardframe" title="Card number" data-ifields-id="card-number" data-ifields-placeholder="Card number" src={`${IFIELDS}/ifield.htm`} />
          </div>
          <div className="dcv-field-label">
            Security code (CVV) *
            <iframe className="dcv-bk-cardframe" title="Security code" data-ifields-id="cvv" data-ifields-placeholder="CVV" src={`${IFIELDS}/ifield.htm`} />
          </div>
        </>
      )}
      <label className="dcv-field-label">
        Expires *
        <input
          value={exp}
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM / YY"
          maxLength={7}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
            setExp(digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits);
          }}
        />
      </label>
      <label className="dcv-field-label">
        Billing ZIP *
        <input value={zip} onChange={(event) => setZip(event.target.value)} autoComplete="billing postal-code" maxLength={12} />
      </label>

      {!isLocal && (
        <>
          {/* Sola's script writes into these three. They must exist, and React must not control them. */}
          <input ref={cardToken} type="hidden" data-ifields-id="card-number-token" />
          <input ref={cvvToken} type="hidden" data-ifields-id="cvv-token" />
          <label ref={sdkError} data-ifields-id="card-data-error" hidden />
          <Script
            src={`${IFIELDS}/ifields.min.js`}
            onReady={() => {
              window.setAccount(iFieldsKey, "CasaNizucBooking", "1.0.0");
              window.enableAutoFormatting(" ");
              window.setIfieldStyle("card-number", FRAME_TEXT);
              window.setIfieldStyle("cvv", FRAME_TEXT);
              setIsReady(true);
            }}
          />
        </>
      )}
    </div>
  );
}
