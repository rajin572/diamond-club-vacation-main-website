"use server";

import type { ApiResult } from "@/lib/api-result";
import { fetchApi, readApi } from "@/lib/fetchWraper";
import type { CardTokens, PaymentState } from "./payment.types";

const post = (body: object): RequestInit => ({ method: "POST", body: JSON.stringify(body) });

export async function getPaymentState(who: { reference: string; email: string }): Promise<ApiResult<PaymentState>> {
  return readApi(fetchApi("/public/card-payment/booking", post(who)));
}

/** Can take up to a minute. `total` is only compared with the saved one, never charged. Never log anything of `card`. */
export async function payBooking(body: { reference: string; email: string; total: number; termsVersion: string; card: CardTokens }): Promise<ApiResult<PaymentState>> {
  return readApi(fetchApi("/public/card-payment/pay", post(body)));
}
