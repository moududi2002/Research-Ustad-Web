import { cn } from "@/lib/cn";
import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

/** Title of a dashboard page with its main action beside it. */
export function PageTitle({ title, text, children }: { title: string; text?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-col gap-x-10 gap-y-5 sm:mb-9 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <h1 className="font-ru-display text-[clamp(1.65rem,1.4rem+1vw,2.2rem)] leading-[1.2] tracking-[-0.022em] text-ru-navy">{title}</h1>
        {text && <p className="mt-2 max-w-[42rem] text-ru-muted">{text}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Panel({ title, text, children, className }: { title?: string; text?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border border-ru-line bg-white p-5 sm:p-7", className)}>
      {title && <h2 className="text-[1.125rem] font-bold leading-snug text-ru-navy">{title}</h2>}
      {text && <p className="mt-1 text-[0.9375rem] leading-relaxed text-ru-muted">{text}</p>}
      {(title || text) && <div className="h-5" />}
      {children}
    </section>
  );
}

type Tone = "navy" | "line" | "quiet" | "danger";

const tones: Record<Tone, string> = {
  navy: "bg-ru-navy text-white hover:bg-ru-blue",
  line: "border border-[#9fb2cc] bg-white text-ru-navy hover:border-ru-navy hover:bg-ru-mist",
  quiet: "text-ru-navy hover:bg-[#e4edf8]",
  danger: "bg-[#a8322a] text-white hover:bg-[#8f2a23]",
};

/** Buttons of the dashboard: a step smaller than those of the public pages. */
export const actionClass = (tone: Tone = "navy", className?: string) =>
  cn(
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-4.5 py-2 text-[0.9375rem] font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55",
    tones[tone],
    className
  );

/** A list could not be loaded: says why, instead of showing it as empty. */
export function LoadError({ title = "This list could not be loaded.", message }: { title?: string; message: string }) {
  return (
    <div className="flex gap-3.5 border border-[#e3b9b5] bg-[#fdf3f2] p-5 text-[#7a231d]">
      <TriangleAlert aria-hidden className="mt-1 size-5 shrink-0" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5">{message}</p>
      </div>
    </div>
  );
}
