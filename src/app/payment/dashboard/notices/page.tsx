import { LoadError, PageTitle } from "@/components/admin/ui";
import Refresher from "@/components/payment/Refresher";
import { cn } from "@/lib/cn";
import { formatDate, formatTime } from "@/lib/format";
import { getNotices } from "@/lib/payment/data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "PayStation notices" };

export default async function Page() {
  const { data, error } = await getNotices();
  return (
    <>
      <PageTitle title="PayStation notices" text="PayStation tells this site when somebody has paid (IPN). Each notice is checked before a payment counts. The last 50 are kept here.">
        <Refresher at={new Date().toISOString()} />
      </PageTitle>
      {!data ? (
        <LoadError message={error} />
      ) : data.length === 0 ? (
        <p className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">No notice has come in yet.</p>
      ) : (
        <ul className="border-x border-t border-ru-line bg-white">
          {data.map((notice) => (
            <li key={notice.id} className="grid gap-x-6 gap-y-1 border-b border-ru-line px-4 py-3.5 leading-snug sm:px-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_9.5rem_11rem] md:items-center">
              <span className="min-w-0">
                <Link href={`/payment/dashboard/transactions/${notice.invoice}`} className="ru-link break-all font-semibold text-ru-navy">
                  {notice.invoice}
                </Link>
              </span>
              <span className="break-all text-[0.9375rem] text-ru-muted">{notice.trxId}</span>
              <span className={cn("text-[0.9375rem] font-semibold", notice.accepted ? "text-[#225444]" : "text-ru-gold-ink")}>{notice.accepted ? "Confirmed" : "Not confirmed yet"}</span>
              <span className="text-[0.9375rem] text-ru-muted">
                {formatDate(notice.createdAt, "short")}, {formatTime(notice.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
