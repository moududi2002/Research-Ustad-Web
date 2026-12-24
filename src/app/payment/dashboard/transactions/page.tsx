import { actionClass, LoadError, PageTitle } from "@/components/admin/ui";
import Filters from "@/components/payment/Filters";
import PaymentList from "@/components/payment/PaymentList";
import Refresher from "@/components/payment/Refresher";
import { plural } from "@/lib/format";
import { getPayments } from "@/lib/payment/data";
import { statusName } from "@/lib/payment/types";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "All payments" };

type Query = Record<string, string | string[] | undefined>;

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const q = String(query.q ?? "").trim().slice(0, 80);
  const status = String(query.status ?? "") in statusName ? String(query.status) : "";
  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const { data, error } = await getPayments({ page, status, q });
  const address = (path: string, extra: Record<string, string> = {}) => {
    const params = new URLSearchParams({ ...(q && { q }), ...(status && { status }), ...extra });
    return params.size ? `${path}?${params}` : path;
  };
  const step = (to: number, name: string, Icon: typeof ChevronLeft, last?: boolean) => {
    const off = !data || to < 1 || to > data.pages;
    const inside = (
      <>
        {!last && <Icon aria-hidden className="size-4.5" />}
        {name}
        {last && <Icon aria-hidden className="size-4.5" />}
      </>
    );
    return off ? (
      <span aria-hidden className={actionClass("line", "invisible")}>
        {inside}
      </span>
    ) : (
      <Link href={address("/payment/dashboard/transactions", to > 1 ? { page: String(to) } : {})} className={actionClass("line")}>
        {inside}
      </Link>
    );
  };

  return (
    <>
      <PageTitle title="All payments" text={data ? `${plural(data.total, "payment")}${q || status ? " found" : ""}, newest first.` : undefined}>
        <Refresher at={new Date().toISOString()} />
        {!!data?.total && (
          <a href={address("/payment/dashboard/export")} className={actionClass("line")}>
            <Download aria-hidden className="size-4.5" />
            Download for Excel
          </a>
        )}
      </PageTitle>
      <Filters q={q} status={status} />
      <div className="mt-6">
        {!data ? (
          <LoadError message={error} />
        ) : data.items.length === 0 ? (
          <p role="status" className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
            {q || status ? "No payment matches this search." : "No payment yet. Make a payment link and send it to the customer."}
          </p>
        ) : (
          <PaymentList items={data.items} />
        )}
      </div>
      {data && data.pages > 1 && (
        <nav aria-label="Pages of payments" className="mt-6 flex items-center justify-between gap-4 sm:justify-start">
          {step(page - 1, "Newer", ChevronLeft)}
          <span className="text-[0.9375rem] text-ru-muted">
            {page} of {data.pages}
          </span>
          {step(page + 1, "Older", ChevronRight, true)}
        </nav>
      )}
    </>
  );
}
