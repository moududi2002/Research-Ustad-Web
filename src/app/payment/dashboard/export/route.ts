import { toField } from "@/lib/admin/dates";
import { PaymentError } from "@/lib/payment/api";
import { readPayments, type Filter } from "@/lib/payment/data";
import { statusName, type Payment } from "@/lib/payment/types";
import type { NextRequest } from "next/server";

/** The backend gives 20 payments at a time. */
const MOST_PAGES = 500;

const cell = (value: unknown) => {
  let text = String(value ?? "");
  // Excel would round a long number and drop a leading zero; as a formula it stays as it is
  if (/^(0\d+|\d{12,})$/.test(text)) return `"=""${text}"""`;
  // Typed by customers: must not run as a formula
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

const columns: [string, (item: Payment) => unknown][] = [
  ["Date", (item) => toField(item.createdAt, true).replace("T", " ")],
  ["Invoice", (item) => item.invoice],
  ["Transaction ID", (item) => item.trxId],
  ["Status", (item) => statusName[item.status] ?? item.status],
  ["Amount BDT", (item) => item.amount],
  ["For", (item) => item.purpose],
  ["Name", (item) => item.name],
  ["Phone", (item) => item.phone],
  ["Email", (item) => item.email],
  ["Paid with", (item) => item.method],
  ["Confirmed", (item) => toField(item.verifiedAt, true).replace("T", " ")],
];

/** Every payment that matches the search, not only the page on the screen. */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  const filter: Filter = { page: 1, status: query.get("status") ?? "", q: (query.get("q") ?? "").slice(0, 80) };
  try {
    const first = await readPayments(filter);
    const items = new Map(first.items.map((item) => [item.id, item]));
    const pages = Math.min(first.pages, MOST_PAGES);
    for (let page = 2; page <= pages; page += 5) {
      const batch = Array.from({ length: Math.min(5, pages - page + 1) }, (_, index) => readPayments({ ...filter, page: page + index }));
      for (const part of await Promise.all(batch)) for (const item of part.items) items.set(item.id, item);
    }
    const rows = [columns.map(([name]) => cell(name)), ...[...items.values()].map((item) => columns.map(([, read]) => cell(read(item))))];
    return new Response(`\uFEFF${rows.map((row) => row.join(",")).join("\r\n")}\r\n`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="research-ustad-payments-${toField(new Date().toISOString())}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (problem) {
    if (problem instanceof PaymentError) return new Response(`${problem.message} Go back and try again.`, { status: 502 });
    throw problem;
  }
}
