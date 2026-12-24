import { cn } from "@/lib/cn";
import type { CheckResult } from "@/lib/payment/types";
import { Check, CircleAlert } from "lucide-react";
import Link from "next/link";

/** PayStation's answer in words, with the original one folded below. */
export default function CheckAnswer({ answer, showLink = true }: { answer: CheckResult; showLink?: boolean }) {
  const Icon = answer.ok ? Check : CircleAlert;
  return (
    <div className={cn("ru-pop border-l-[3px] bg-white p-5 sm:p-6", answer.ok ? "border-[#2f6f5b]" : "border-ru-gold")}>
      <p className="flex items-start gap-3 text-[1.125rem] font-bold leading-snug text-ru-navy">
        <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", answer.ok ? "text-[#2f6f5b]" : "text-ru-gold-ink")} strokeWidth={2.5} />
        {answer.title}
      </p>
      <p className="mt-1.5 max-w-[44rem] text-ru-muted">{answer.text}</p>
      {answer.facts.length > 0 && (
        <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {answer.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[0.875rem] text-ru-muted">{fact.label}</dt>
              <dd className="break-all font-semibold text-ru-navy">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {showLink && answer.invoice && (
        <Link href={`/payment/dashboard/transactions/${answer.invoice}`} className="ru-link mt-5 inline-block font-semibold text-ru-gold-ink">
          Open this payment
        </Link>
      )}
      <details className="mt-5 text-[0.9375rem]">
        <summary className="inline-flex min-h-10 cursor-pointer items-center font-semibold text-ru-navy underline decoration-ru-gold underline-offset-4">Full answer from PayStation</summary>
        <pre tabIndex={0} aria-label="Full answer from PayStation" className="mt-1 max-h-96 overflow-auto bg-ru-mist p-4 text-[0.875rem] leading-relaxed">
          {answer.raw}
        </pre>
      </details>
    </div>
  );
}
