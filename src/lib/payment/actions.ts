"use server";

import type { FormState } from "@/lib/actions";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { paymentApi, PaymentError, sendPayment } from "./api";
import { PAYMENT_COOKIE, PAYMENT_HOME, paymentSessionOpen } from "./session";
import { statusName, taka, type CheckResult, type LinkInput, type NewLink, type PaymentStatus } from "./types";

const text = (value: unknown, length = 200) => String(value ?? "").trim().slice(0, length);

export async function paymentLogin(_state: FormState, form: FormData): Promise<FormState> {
  const email = text(form.get("email"), 255);
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { message: "Enter the email address and password of the payment account." };
  let token = "";
  try {
    const response = await sendPayment("/login", "POST", { email, password });
    if (response.status === 429) return { message: "Too many attempts. Wait 15 minutes, then try again." };
    if (response.status >= 500) return { message: "Signing in is not available right now. Please try again shortly." };
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.token) return { message: "The email address or password is not correct." };
    token = result.token;
  } catch {
    return { message: "The server could not be reached. Check your connection and try again." };
  }
  if (!paymentSessionOpen(token)) return { message: "The server sent an invalid session. Please try again." };
  (await cookies()).set(PAYMENT_COOKIE, token, {
    path: "/payment",
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 2 * 3600,
  });
  redirect(PAYMENT_HOME);
}

export async function paymentLogout() {
  const jar = await cookies();
  const token = jar.get(PAYMENT_COOKIE)?.value;
  jar.delete({ name: PAYMENT_COOKIE, path: "/payment" });
  if (paymentSessionOpen(token)) {
    try {
      await sendPayment("/logout", "POST", undefined, token);
    } catch {
      // Signed out here even if the backend did not hear about it.
    }
  }
  redirect("/payment/login");
}

type Result<T> = { ok: true; message: string; data: T } | { ok: false; message: string };

async function attempt<T>(message: string, work: () => Promise<T>): Promise<Result<T>> {
  try {
    const data = await work();
    revalidatePath(PAYMENT_HOME, "layout");
    return { ok: true, message, data };
  } catch (problem) {
    if (!(problem instanceof PaymentError)) throw problem;
    // A refused payment is in the list as well
    revalidatePath(PAYMENT_HOME, "layout");
    return { ok: false, message: problem.message };
  }
}

export async function createLink(input: LinkInput): Promise<Result<NewLink>> {
  const amount = Number(input.amount);
  if (!Number.isInteger(amount) || amount < 1 || amount > 10_000_000) {
    return { ok: false, message: "Enter the amount as a whole number of taka." };
  }
  const link = { amount, name: text(input.name, 150), email: text(input.email, 255), phone: text(input.phone, 20), purpose: text(input.purpose) };
  if (link.phone.replace(/\D/g, "").length < 10) return { ok: false, message: "The phone number needs 10 to 20 digits." };
  const address = text(input.address, 500);
  const items = text(input.items, 2000);
  return attempt("The payment link is ready.", async () => {
    const made = await paymentApi("/initiate", "POST", {
      amount,
      customerName: link.name,
      customerEmail: link.email,
      customerPhone: link.phone,
      payWithCharge: input.customerPaysCharge ? 1 : 0,
      ...(link.purpose && { reference: link.purpose }),
      ...(address && { customerAddress: address }),
      ...(items && { checkoutItems: items }),
      ...(input.emi && { emi: 1 }),
    });
    return { ...link, invoice: text(made.invoiceNumber), url: text(made.paymentUrl, 2000) };
  });
}

const reasons: Record<string, string> = {
  "Gateway did not confirm a transaction": "PayStation has no payment for this number yet. The link may not have been opened, or the number is mistyped.",
  "Invoice mismatch": "PayStation answered for another invoice, so nothing was changed here.",
  "Transaction ID mismatch": "PayStation answered for another transaction, so nothing was changed here.",
  "Transaction not created in this dashboard": "PayStation knows it, with the details below, but its link was not made here. Course payments are kept on the workshop site.",
  "Stored transaction ID mismatch": "The transaction ID differs from the one stored here. Compare both numbers in the PayStation panel before you accept this payment.",
  "Payment amount could not be verified": "The paid amount could not be matched with the amount asked. Look it up in the PayStation panel.",
  "Unknown gateway transaction status": "PayStation gave a status that this dashboard does not know.",
  "Missing gateway transaction ID": "PayStation sent no transaction ID, so the payment is not counted as paid.",
};

function explain(result: any): CheckResult {
  const data = result?.gateway?.data ?? {};
  const status = (result?.status ?? "") as PaymentStatus;
  const amount = Number(data.request_amount ?? data.payment_amount);
  const facts = [
    { label: "PayStation status", value: text(data.trx_status) },
    { label: "Amount", value: amount > 0 ? taka(amount) : "" },
    { label: "Paid with", value: text(data.payment_method) },
    { label: "Transaction ID", value: text(data.trx_id) },
    { label: "Invoice number", value: text(data.invoice_number) },
  ].filter((fact) => fact.value);
  const known = result?.saved === true;
  const elsewhere = result?.reason === "Transaction not created in this dashboard";
  return {
    ok: result?.verified === true,
    title: result?.verified ? "This payment is confirmed." : known ? `Status: ${statusName[status] ?? status}.` : elsewhere ? "This payment is not from this dashboard." : "Not confirmed.",
    text: result?.verified
      ? "PayStation confirms that the money was paid in full."
      : known
        ? "This is what PayStation says now. The payment here was updated to match."
        : (reasons[result?.reason] ?? "PayStation did not confirm this payment."),
    facts,
    invoice: known ? text(data.invoice_number) : "",
    raw: JSON.stringify(result?.gateway ?? {}, null, 2),
  };
}

/** Asks PayStation itself; what the customer's browser said never counts. */
export async function checkPayment(kind: "invoice" | "transaction", value: string): Promise<Result<CheckResult>> {
  const number = text(value, 81);
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(number)) return { ok: false, message: "This number may only have letters, digits, - and _." };
  return attempt("PayStation has answered.", async () =>
    explain(await (kind === "invoice" ? paymentApi("/status/v1", "POST", { invoiceNumber: number }) : paymentApi("/status/v2", "POST", { trxId: number })))
  );
}
