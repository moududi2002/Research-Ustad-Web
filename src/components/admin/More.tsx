import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** Optional fields, folded away while adding so the short form stays short. */
export default function More({ title, open, children }: { title: string; open: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border border-ru-line bg-white">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 py-3 hover:bg-[#f7faff] sm:px-7 [&::-webkit-details-marker]:hidden">
        <span className="text-[1.125rem] font-bold leading-snug text-ru-navy">{title}</span>
        <span className="text-[0.9375rem] text-ru-muted">Optional</span>
        <ChevronDown aria-hidden className="ml-auto size-5 text-ru-navy transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-7 pt-2 sm:px-7">{children}</div>
    </details>
  );
}
