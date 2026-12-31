import { unstable_rethrow } from "next/navigation";

/** What a request to the API gives back. `status` is 0 when no answer came. `message` is the API's own text, to be shown as it is. */
export type ApiFailure = { success: false; status: number; message: string };
export type ApiResult<T = unknown> = { success: true; status: number; message: string; data: T } | ApiFailure;

export const NO_ANSWER: ApiFailure = { success: false, status: 0, message: "We could not reach the server. Please check your connection and try again." };

/** Calls a server action from the browser. When the connection is lost the action throws: that becomes NO_ANSWER, a redirect goes on. */
export async function runAction<T>(action: () => Promise<ApiResult<T>>): Promise<ApiResult<T>> {
  try {
    return await action();
  } catch (error) {
    unstable_rethrow(error);
    return NO_ANSWER;
  }
}
