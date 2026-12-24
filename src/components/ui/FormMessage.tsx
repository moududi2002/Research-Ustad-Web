import { cn } from "@/lib/cn";

/** Result of a form, announced to screen readers when it appears. */
export function FormMessage({ ok, message, className }: { ok?: boolean; message?: string; className?: string }) {
  return (
    <p
      role="status"
      className={cn(
        "text-[0.9375rem] leading-snug empty:hidden",
        ok ? "border-l-[3px] border-[#2f6f5b] pl-3.5 text-[#225444]" : "border-l-[3px] border-[#a8322a] pl-3.5 text-[#8f2a23]",
        className
      )}
    >
      {message}
    </p>
  );
}
