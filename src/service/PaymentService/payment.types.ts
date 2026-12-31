/** Card payment of a saved Casa Nizuc booking. The API charges the price saved with the booking; Sola keeps the card, we only pass on tokens. */
export interface CardPaymentSettings {
  /** Sola's public key for the card fields. */
  iFieldsKey: string;
  termsVersion: string;
  termsUrl: string;
}

export interface PaymentState {
  reference: string;
  status: "requested" | "processing" | "paid" | "declined" | "review" | "cancelled";
  /** Null while the team still has to confirm the price. */
  total: number | null;
  canPay: boolean;
  /** For the guest, as it is. */
  message: string;
}

export interface CardTokens {
  cardToken: string;
  cvvToken: string;
  /** MMYY */
  exp: string;
  name: string;
  zip: string;
}
