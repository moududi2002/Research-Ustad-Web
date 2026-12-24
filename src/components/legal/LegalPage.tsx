import Contents from "@/components/legal/Contents";
import FilmBand from "@/components/ui/FilmBand";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { Film } from "@/lib/film";
import { legalLinks } from "@/lib/site";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** One of a policy's main points, with the section that sets it out in full. */
export type Point = { icon: LucideIcon; title: string; text: string; section: string };

export default function LegalPage({
  title,
  lead,
  updated,
  path,
  film,
  points,
  sections,
  children,
}: {
  title: string;
  lead: string;
  updated: string;
  path: string;
  film: Film;
  points: Point[];
  sections: { id: string; name: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader film={film} crumbs={[{ name: title }]} kicker={`Last updated ${updated}`} title={title} lead={lead} />

      <nav aria-label="Policies" className="border-b border-ru-line">
        <Wrap>
          <ul className="flex flex-wrap gap-x-9">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.href === path ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-12 items-center border-b-[3px] text-[0.9688rem] font-semibold transition-colors lg:min-h-16",
                    link.href === path ? "border-ru-gold text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </nav>

      <Wrap className="py-14 lg:py-20">
        <h2 className="ru-h2 text-ru-navy">The main points</h2>
        <p className="mt-3 text-ru-muted">A short guide to the policy. The full text below is what applies.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {points.map(({ icon: Icon, title: point, text, section }) => (
            <li key={point}>
              <a href={`#${section}`} className="group flex h-full flex-col border-t-[3px] border-ru-gold bg-ru-mist p-6 sm:p-7">
                <span className="grid size-12 place-items-center rounded-full bg-ru-navy text-ru-gold">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="ru-h3 mt-5 text-ru-navy">{point}</span>
                <span className="mt-2 text-[0.9688rem] leading-relaxed text-ru-muted">{text}</span>
                <span className="mt-auto pt-5 text-[0.9375rem] font-semibold text-ru-navy">
                  <span className="ru-link">Read section {section.replace("section-", "")}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Wrap>

      <Wrap className="grid gap-x-16 gap-y-10 pb-16 lg:grid-cols-12 lg:pb-24">
        <aside className="lg:col-span-4">
          <div data-contents className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-2">
            <details className="border border-ru-line px-5 py-2 lg:hidden">
              <summary className="cursor-pointer py-2 font-semibold text-ru-navy">On this page</summary>
              <div className="pb-4 pt-2">
                <Contents sections={sections} />
              </div>
            </details>
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="mb-4 font-semibold text-ru-navy">On this page</p>
              <Contents sections={sections} />
            </nav>
          </div>
        </aside>
        <article className="ru-prose max-w-[46rem] lg:col-span-8">{children}</article>
      </Wrap>

      <Wrap className="pb-16 lg:pb-24">
        <FilmBand film="speech" title="Something unclear?">
          <p className="ru-lead mt-4 max-w-[30rem]">Write to us and we will explain how a policy applies to you.</p>
          <ButtonLink href="/contact" className="mt-7 self-start">
            Contact Research Ustad
          </ButtonLink>
        </FilmBand>
      </Wrap>
    </>
  );
}
