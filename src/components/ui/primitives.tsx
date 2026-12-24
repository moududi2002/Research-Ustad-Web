import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import HeroFilm from "./HeroFilm";
import JsonLd from "./JsonLd";
import { SITE_URL } from "@/lib/config";
import { isCentred, type Film } from "@/lib/film";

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
                tone === "navy" ? "text-ru-gold" : "text-ru-gold-ink"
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

/** Section heading with its "see all" link on the same line. */
export function Heading({
  children,
  text,
  link,
  light = false,
}: {
  children: ReactNode;
  text?: ReactNode;
  link?: { name: string; href: string };
  light?: boolean;
}) {
  return (
    <div className="flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className={cn("ru-h2 max-w-[24ch]", light ? "text-white" : "text-ru-navy")}>{children}</h2>
        {text && <p className={cn("mt-4 max-w-[38rem]", light ? "text-white/80" : "text-ru-muted")}>{text}</p>}
      </div>
      {link && (
        <MoreLink href={link.href} className={cn("shrink-0", light ? "text-white" : "text-ru-navy")}>
          {link.name}
        </MoreLink>
      )}
    </div>
  );
}

type ButtonTone = "navy" | "gold" | "light" | "outline" | "outline-light";

const buttonTones: Record<ButtonTone, string> = {
  navy: "bg-ru-navy text-white hover:bg-ru-blue",
  gold: "bg-ru-gold text-ru-navy-deep hover:bg-white",
  light: "bg-white text-ru-navy hover:bg-ru-gold",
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
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: trail
            .filter((item, index) => item.href || index === trail.length - 1)
            .map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.href && `${SITE_URL}${item.href}`,
            })),
        }}
      />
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
                <Link href={item.href} className="-my-1 inline-block py-1">
                  <span className="ru-hoverline">{item.name}</span>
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

/** Blue band that opens every page, with a film of its subject on the right (below the text on phones). */
export function PageHeader({
  crumbs,
  title,
  film = "flock",
  size = "page",
  kicker,
  lead,
  aside,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  film?: Film;
  /** "title" is for long titles: papers, courses, posts. */
  size?: "page" | "title";
  kicker?: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
      <HeroFilm
        film={film}
        className={cn(
          "inset-x-0 bottom-0 h-60 object-cover sm:h-80 lg:inset-y-0 lg:left-auto lg:h-full",
          isCentred(film)
            ? "ru-film-float lg:right-[max(1rem,calc((100vw-1440px)/2))] lg:w-[43%] lg:max-w-[42rem]"
            : "ru-film object-right lg:right-[max(0px,calc((100vw-1560px)/2))] lg:w-[75rem] lg:max-w-[88%]"
        )}
      />
      <Wrap className="relative pb-[16rem] pt-8 sm:pb-[21rem] lg:flex lg:min-h-[31rem] lg:flex-col lg:pb-16 lg:pt-10">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-10 lg:mt-auto lg:max-w-[60%] lg:pt-14">
          {kicker && <p className="mb-3 font-semibold text-ru-gold">{kicker}</p>}
          <h1 className={size === "title" ? "ru-title" : "ru-h1 max-sm:text-[2.25rem]"}>{title}</h1>
          {lead && <p className="ru-lead mt-6 max-w-[38rem] text-white/85">{lead}</p>}
          {children}
          {aside && <div className="mt-9">{aside}</div>}
        </div>
      </Wrap>
    </header>
  );
}

/** Figures shown beside a page title. */
export function HeaderFigures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-6">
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
