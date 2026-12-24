import "server-only";
import { cache } from "react";
import { paymentApi, PaymentError } from "./api";
import type { GatewayNotice, Payment, PaymentStatus, PaymentSummary } from "./types";

const text = (value: unknown) => (value === undefined || value === null ? "" : String(value).trim());

const toPayment = (raw: any): Payment => ({
  id: text(raw._id),
  invoice: text(raw.invoiceNumber),
  trxId: text(raw.trxId),
  status: text(raw.status) as PaymentStatus,
  amount: Number(raw.amount) || 0,
  customerPaysCharge: raw.payWithCharge === 1,
  name: text(raw.customerName),
  email: text(raw.customerEmail),
  phone: text(raw.customerPhone),
  address: text(raw.customerAddress),
  purpose: text(raw.reference),
  items: text(raw.checkoutItems),
  method: text(raw.paymentMethod),
  link: /^https:\/\//.test(text(raw.paymentUrl)) ? text(raw.paymentUrl) : "",
  message: text(raw.gatewayMessage),
  createdAt: text(raw.createdAt),
  verifiedAt: text(raw.verifiedAt),
});

/** Sends on redirects, and turns every other failure into a sentence for the page. */
async function attempt<T>(read: () => Promise<T>): Promise<{ data: T | null; error: string }> {
  try {
    return { data: await read(), error: "" };
  } catch (problem) {
    if (problem instanceof PaymentError) return { data: null, error: problem.message };
    throw problem;
  }
}

export const getPaymentAdmin = cache(() =>
  attempt(async () => {
    const raw = await paymentApi("/me");
    return { email: text(raw.email), live: raw.environment === "live" };
  })
);


export interface Filter {
  page: number;
  status: string;
  q: string;
}

export const readPayments = async ({ page, status, q }: Filter) => {
  const query = new URLSearchParams({ page: String(page), status: status || "all", q });
  const raw = await paymentApi(`/transactions?${query}`);
  return {
    items: (Array.isArray(raw.items) ? raw.items : []).map(toPayment) as Payment[],
    total: Number(raw.total) || 0,
    pages: Number(raw.pages) || 1,
  };
};

export const getPayments = (filter: Filter) => attempt(() => readPayments(filter));

export const getPayment = (invoice: string) =>
  attempt(async () => (await readPayments({ page: 1, status: "", q: invoice })).items.find((item) => item.invoice === invoice) ?? null);

export const getNotices = () =>
  attempt(async () =>
    (((await paymentApi("/webhooks")).items ?? []) as any[]).map(
      (raw): GatewayNotice => ({
        id: text(raw._id),
        invoice: text(raw.invoiceNumber),
        trxId: text(raw.trxId),
        accepted: raw.accepted === true,
        createdAt: text(raw.createdAt),
      })
    )
  );

/** The backend's totals for waiting and failed also hold links that were never made; these count what the list shows. */
export const getSummary = () =>
  attempt(async (): Promise<PaymentSummary> => {
    const raw = await paymentApi("/summary");
    const count = (key: string) => Number(raw[key]) || 0;
    const listed = async (status: PaymentStatus) => (await readPayments({ page: 1, status, q: "" })).total;
    const [waiting, failed] = await Promise.all([count("pending") && listed("pending"), count("failed") && listed("failed")]);
    return { total: count("total"), paid: count("success"), waiting, failed, refunded: count("refunded"), revenue: count("revenue") };
  });
