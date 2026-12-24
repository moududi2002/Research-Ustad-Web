import { formatDate, formatTime } from "@/lib/format";
import { taka, type Payment } from "@/lib/payment/types";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import PaymentTag from "./PaymentTag";

/** One line per payment on a wide screen, three short lines on a phone. */
export default function PaymentList({ items }: { items: Payment[] }) {
  return (
    <ul className="border-x border-t border-ru-line bg-white">
      {items.map((item) => (
        <li key={item.id} className="border-b border-ru-line">
          <Link
            href={`/payment/dashboard/transactions/${item.invoice}`}
            className="group flex items-center gap-3 px-4 py-3.5 leading-snug transition-colors hover:bg-[#f7faff] sm:px-5"
          >
            <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_7.5rem_8rem]">
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ru-navy">{item.name || "No name"}</span>
                <span className="block truncate text-[0.875rem] text-ru-muted">{item.purpose || item.email}</span>
              </span>
              <span className="text-right font-semibold tabular-nums text-ru-navy md:order-4">{taka(item.amount)}</span>
              <span className="text-[0.875rem] text-ru-muted md:order-2">
                {formatDate(item.createdAt, "short")}, {formatTime(item.createdAt)}
              </span>
              <span className="text-right md:order-3 md:text-left">
                <PaymentTag status={item.status} />
              </span>
            </span>
            <ChevronRight aria-hidden className="size-5 shrink-0 text-[#7f8fa9] transition-transform group-hover:translate-x-1 group-hover:text-ru-navy max-sm:hidden" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
