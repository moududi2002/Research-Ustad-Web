import { LoadError, PageTitle, Panel, actionClass } from "@/components/admin/ui";
import PaymentList from "@/components/payment/PaymentList";
import Refresher from "@/components/payment/Refresher";
import { getPayments, getSummary } from "@/lib/payment/data";
import { taka } from "@/lib/payment/types";
import { Link2, SearchCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Overview" };

const ALL = "/payment/dashboard/transactions";

export default async function Page() {
  const [summary, latest] = await Promise.all([getSummary(), getPayments({ page: 1, status: "", q: "" })]);
  const { data } = summary;
  if (!data) {
    return (
      <>
        <PageTitle title="Payments" />
        <LoadError title="The payments could not be loaded." message={summary.error} />
      </>
    );
  }
  const figures = [
    { name: "Payments in all", value: data.total, href: ALL },
    { name: "Paid", value: data.paid, href: `${ALL}?status=success` },
    { name: "Not paid yet", value: data.waiting, href: `${ALL}?status=pending` },
    { name: "Failed", value: data.failed, href: `${ALL}?status=failed` },
    { name: "Refunded", value: data.refunded, href: `${ALL}?status=refunded` },
  ];
  return (
    <>
      <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
        <Image
          src="/film/coins.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1250px"
          className="object-cover object-right opacity-40 [mask-image:linear-gradient(90deg,transparent_25%,#000_75%)] sm:opacity-80"
        />
        <div className="relative px-6 py-9 sm:px-9 sm:py-12">
          <h1 className="text-[1.0625rem] text-white/85">Received through this dashboard</h1>
          <p className="mt-2 font-ru-display text-[clamp(2.1rem,1.6rem+2.4vw,3.4rem)] leading-[1.1] tracking-[-0.03em]">{taka(data.revenue)}</p>
          <p className="mt-3 max-w-[34rem] text-white/85">
            Only payments that PayStation has confirmed. Refunds are left out, and course registrations are paid on the workshop site.
          </p>
        </div>
      </header>
      <ul className="grid grid-cols-2 border-l border-ru-line bg-white sm:grid-cols-5">
        {figures.map((item) => (
          <li key={item.name} className="border-b border-r border-ru-line max-sm:first:col-span-2">
            <Link href={item.href} className="group flex h-full flex-col px-5 py-5 transition-colors hover:bg-[#f7faff]">
              <span className="font-ru-display text-[2rem] leading-none tracking-[-0.03em] text-ru-navy">{item.value.toLocaleString("en-US")}</span>
              <span className="mt-2 text-[0.9375rem] text-ru-muted">
                <span className="ru-hoverline">{item.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-3 sm:flex">
        <Link href="/payment/dashboard/new" className={actionClass("navy", "min-h-12")}>
          <Link2 aria-hidden className="size-4.5" />
          New payment link
        </Link>
        <Link href="/payment/dashboard/check" className={actionClass("line", "min-h-12")}>
          <SearchCheck aria-hidden className="size-4.5" />
          Check a payment
        </Link>
        <span className="grid sm:ml-auto">
          <Refresher at={new Date().toISOString()} />
        </span>
      </div>
      <section className="mt-9">
        <h2 className="mb-3 font-ru-display text-[1.375rem] leading-none tracking-[-0.02em] text-ru-navy">Latest payments</h2>
        {!latest.data ? (
          <LoadError message={latest.error} />
        ) : latest.data.items.length === 0 ? (
          <Panel>
            <p className="py-5 text-center text-ru-muted">No payment yet. Make a payment link and send it to the customer.</p>
          </Panel>
        ) : (
          <>
            <PaymentList items={latest.data.items.slice(0, 8)} />
            {latest.data.total > 8 && (
              <Link href={ALL} className={actionClass("line", "mt-5")}>
                All payments
              </Link>
            )}
          </>
        )}
      </section>
    </>
  );
}
