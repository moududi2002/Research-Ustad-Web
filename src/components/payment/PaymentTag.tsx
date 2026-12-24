import { cn } from "@/lib/cn";
import { statusName, type PaymentStatus } from "@/lib/payment/types";

export default function PaymentTag({ status, className }: { status: PaymentStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap px-2 py-0.5 text-[0.8125rem] font-semibold leading-snug",
        status === "success"
          ? "bg-[#e3f0ea] text-[#225444]"
          : /failed/.test(status)
            ? "bg-[#fbeae8] text-[#8f2a23]"
            : status === "refunded"
              ? "bg-[#e4edf8] text-ru-navy"
              : "bg-ru-gold-wash text-ru-gold-ink",
        className
      )}
    >
      {statusName[status] ?? status}
    </span>
  );
}
