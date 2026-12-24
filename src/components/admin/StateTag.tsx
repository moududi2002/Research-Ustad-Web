import type { Approval } from "@/lib/admin/types";
import { cn } from "@/lib/cn";

const names: Record<Approval, string> = { approved: "On the website", pending: "Waiting for approval", rejected: "Declined" };

/** Whether visitors can see a paper or post. */
export default function StateTag({ state, className }: { state: Approval; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap px-2 py-0.5 text-[0.8125rem] font-semibold leading-snug",
        state === "approved" ? "bg-[#e3f0ea] text-[#225444]" : state === "pending" ? "bg-ru-gold-wash text-ru-gold-ink" : "bg-[#fbeae8] text-[#8f2a23]",
        className
      )}
    >
      {names[state]}
    </span>
  );
}
