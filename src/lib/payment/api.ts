/** Requests of the payment dashboard. The token stays on this server; the browser only holds the cookie. */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "../config";
import { PAYMENT_COOKIE, paymentSessionOpen } from "./session";

export class PaymentError extends Error {}

export const sendPayment = (path: string, method: string, body?: unknown, token?: string) =>
  fetch(`${API_URL}/payment-admin${path}`, {
    method,
    headers: {
      Accept: "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body !== undefined && { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    // The backend itself waits up to 12 seconds for PayStation, twice for some checks
    signal: AbortSignal.timeout(30_000),
  });

export async function paymentApi(path: string, method = "GET", body?: unknown): Promise<any> {
  const token = (await cookies()).get(PAYMENT_COOKIE)?.value;
  if (!paymentSessionOpen(token)) redirect("/payment/session-ended");
  let response: Response;
  try {
    response = await sendPayment(path, method, body, token);
  } catch {
    throw new PaymentError("The server could not be reached. Check the connection and try again.");
  }
  if (response.status === 401) redirect("/payment/session-ended");
  const result = await response.json().catch(() => null);
  if (response.ok && result) return result;
  if (response.status === 502) throw new PaymentError(wording[result?.message] ?? "PayStation did not answer. Try again in a moment.");
  if (response.status === 400) throw new PaymentError(refused(result));
  throw new PaymentError("The server could not do this. Try again; if it keeps happening, check the server log.");
}

const wording: Record<string, string> = {
  "PayStation did not create a valid payment link": "PayStation refused this payment, so there is no link. Check the phone number, email and amount, then try again.",
  "Could not connect to PayStation": "PayStation could not be reached, so there is no link. Try again in a moment.",
};

const fields: Record<string, string> = {
  amount: "The amount is a whole number of taka, up to 10,000,000.",
  customerName: "The name needs at least 2 letters.",
  customerEmail: "The email address is not complete.",
  customerPhone: "The phone number needs 10 to 20 digits.",
};

const refused = (result: any) =>
  Object.keys(result?.errors?.fieldErrors ?? {})
    .map((key) => fields[key])
    .filter(Boolean)
    .join(" ") || `${String(result?.message || "The backend did not accept this").replace(/\.$/, "")}.`;
