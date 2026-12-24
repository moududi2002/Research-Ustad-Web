export type PaymentStatus = "initiating" | "pending" | "processing" | "success" | "failed" | "refunded" | "initiation_failed";

export const statusName: Record<PaymentStatus, string> = {
  success: "Paid",
  pending: "Not paid yet",
  processing: "Processing",
  initiating: "Link not ready",
  failed: "Failed",
  initiation_failed: "No link made",
  refunded: "Refunded",
};

export interface Payment {
  id: string;
  invoice: string;
  trxId: string;
  status: PaymentStatus;
  amount: number;
  customerPaysCharge: boolean;
  name: string;
  email: string;
  phone: string;
  address: string;
  purpose: string;
  items: string;
  method: string;
  link: string;
  message: string;
  createdAt: string;
  verifiedAt: string;
}

export interface PaymentSummary {
  total: number;
  paid: number;
  waiting: number;
  failed: number;
  refunded: number;
  revenue: number;
}

export interface GatewayNotice {
  id: string;
  invoice: string;
  trxId: string;
  accepted: boolean;
  createdAt: string;
}

export interface LinkInput {
  amount: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  customerPaysCharge: boolean;
  address: string;
  items: string;
  emi: boolean;
}

export interface NewLink {
  invoice: string;
  url: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  amount: number;
}

/** What PayStation says about one payment, in words. */
export interface CheckResult {
  ok: boolean;
  title: string;
  text: string;
  facts: { label: string; value: string }[];
  /** Set when the payment is in this dashboard. */
  invoice: string;
  raw: string;
}

export const taka = (amount: number) => `BDT ${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
