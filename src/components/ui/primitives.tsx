import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import Arcs from "./Arcs";

/** Page gutter and maximum measure. */
export function Wrap({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/**
 * A numbered section, set like a section of a paper: the number and name
 * sit in the left margin, the content runs beside them.
 */
export function Section({
  number,
  name,
  id,
  tone = "white",
  children,
  className,
}: {
  number: string;
  name: string;
  id?: string;
  tone?: "white" | "mist" | "navy";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 lg:py-32",
        tone === "mist" && "bg-ru-mist",
        tone === "navy" && "ru-dark bg-ru-navy text-white",
        className
      )}
    >
      <Wrap className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <p
            className={cn(
              "ru-note flex items-baseline gap-3 lg:sticky lg:top-28 lg:block",
              tone === "navy" ? "text-white/75" : "text-ru-muted"
            )}
          >
            <span
              className={cn(
                "font-ru-display text-[1.75rem] leading-none tracking-tight lg:mb-2 lg:block",
                tone === "navy" ? "text-ru-rose" : "text-ru-rose-ink"
              )}
            >
              {number}
            </span>
            {name}
          </p>
        </div>
        <div className="min-w-0 lg:col-span-10">{children}</div>
      </Wrap>
    </section>
  );
}

type ButtonTone = "navy" | "light" | "outline" | "outline-light";

const buttonTones: Record<ButtonTone, string> = {
  navy: "bg-ru-navy text-white hover:bg-ru-blue",
  light: "bg-white text-ru-navy hover:bg-ru-rose",
  outline: "border border-ru-navy text-ru-navy hover:bg-ru-navy hover:text-white",
  "outline-light": "border border-white/55 text-white hover:border-white hover:bg-white hover:text-ru-navy",
};

export const buttonClass = (tone: ButtonTone = "navy", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.9375rem] font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    buttonTones[tone],
    className
  );

export function ButtonLink({
  href,
  tone = "navy",
  children,
  className,
}: {
  href: string;
  tone?: ButtonTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClass(tone, className)}>
      {children}
    </Link>
  );
}

/** Quiet "go to the full list" link that closes a section. */
export function MoreLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3 py-2 text-[0.9375rem] font-semibold", className)}
    >
      <span className="ru-link">{children}</span>
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-ru group-hover:translate-x-1.5"
      />
    </Link>
  );
}

export interface Crumb {
  name: string;
  href?: string;
}

/** Path back up the site; the last entry is the current page. */
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap gap-x-2.5 text-[0.9375rem]", light ? "text-white/70" : "text-ru-muted")}>
        {trail.map((item, index) => (
          <Fragment key={item.name}>
            {index > 0 && (
              <li aria-hidden className="opacity-60">
                /
              </li>
            )}
            <li className="min-w-0">
              {item.href ? (
                <Link href={item.href} className="ru-hoverline">
                  {item.name}
                </Link>
              ) : (
                <span aria-current="page" className="line-clamp-1">
                  {item.name}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

/** Navy band that opens every main page. `aside` sits at the lower right on wide screens. */
export function PageHeader({
  crumbs,
  title,
  lead,
  aside,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
      <Arcs className="-right-[14rem] -top-[13rem] size-[44rem] text-ru-navy-deep/55 lg:-right-[8rem] lg:-top-[17rem] lg:size-[60rem]" />
      <Wrap className="relative pb-14 pt-8 lg:pb-20 lg:pt-10">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-12 grid items-end gap-x-14 gap-y-10 lg:mt-20 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-9"}>
            <h1 className="ru-h1 max-sm:text-[2.25rem]">{title}</h1>
            {lead && <p className="ru-lead mt-6 max-w-[42rem] text-white/80">{lead}</p>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </Wrap>
    </header>
  );
}

/** Figures shown beside a page title. */
export function HeaderFigures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-6 lg:justify-end">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse">
          <dt className="mt-2 text-[0.9375rem] text-white/75">{item.label}</dt>
          <dd className="font-ru-display text-[clamp(2.4rem,2rem+1.4vw,3.4rem)] leading-none tracking-[-0.035em]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** What a list says when there is nothing in it. */
export function EmptyNote({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-y border-ru-line py-14">
      <p className="ru-h3 text-ru-navy">{title}</p>
      {children && <div className="mt-2 max-w-[36rem] text-ru-muted">{children}</div>}
    </div>
  );
}

/** Label and value pairs, one per line. */
export function FactList({ items, className }: { items: { label: string; value: ReactNode }[]; className?: string }) {
  const shown = items.filter((item) => item.value);
  if (shown.length === 0) return null;
  return (
    <dl className={cn("border-t border-ru-line", className)}>
      {shown.map((item) => (
        <div key={item.label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ru-line py-3 text-[0.9688rem]">
          <dt className="text-ru-muted">{item.label}</dt>
          <dd className="min-w-0 break-words font-medium text-ru-navy">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
