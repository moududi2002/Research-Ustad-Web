/** The payment dashboard has an account and a session of its own, apart from the members' login. */
export const PAYMENT_COOKIE = "ru_payment_admin";
export const PAYMENT_HOME = "/payment/dashboard";

/**
 * Whether a token still looks usable. As with the other login, the backend
 * verifies it on every request; this only decides which page to show.
 */
export function paymentSessionOpen(token: string | undefined): token is string {
  if (!token) return false;
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const data = JSON.parse(atob(part));
    return data.aud === "payment-admin" && data.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}
