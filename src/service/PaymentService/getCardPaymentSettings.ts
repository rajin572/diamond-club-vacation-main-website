import { getBaseUrl } from "@/helpers/config/envConfig";
import { fetchApi, readApi } from "@/lib/fetchWraper";
import type { CardPaymentSettings } from "./payment.types";

/**
 * The settings of the payment step, or null while card payment is off: then the booking page works without a card. Also null when the API does not
 * answer, and without BOOKING_API_ORIGIN, because only a booking that the API saved can be paid.
 */
export async function getCardPaymentSettings(): Promise<CardPaymentSettings | null> {
  if (!getBaseUrl() || !process.env.BOOKING_API_ORIGIN) return null;
  const result = await readApi<{ isOpen: boolean } & { [Key in keyof CardPaymentSettings]: string | null }>(
    fetchApi("/public/card-payment", { signal: AbortSignal.timeout(5000) })
  );
  if (!result.success) return null;
  const { isOpen, iFieldsKey, termsVersion, termsUrl } = result.data;
  return isOpen && iFieldsKey && termsVersion && termsUrl ? { iFieldsKey, termsVersion, termsUrl } : null;
}
