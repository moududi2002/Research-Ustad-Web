"use client";

import type { Paper } from "@/lib/types";
import { cn } from "@/lib/cn";
import { paperTypeName, plural } from "@/lib/format";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";

export type StackPaper = Pick<Paper, "id" | "slug" | "title" | "year" | "venue" | "type">;

const sheetColor: Record<Paper["type"], string> = {
  journal: "bg-ru-gold",
  conference: "bg-ru-sky",
  "book chapter": "bg-white",
};

const typeOrder: Paper["type"][] = ["journal", "conference", "book chapter"];

/** A small, repeatable sideways shift so each stack looks laid down by hand. */
const shift = (id: string) =>
  ([...id].reduce((sum, char) => sum * 31 + char.charCodeAt(0), 7) >>> 0) % 7 - 3;

/**
 * Fig. 1. Every published paper in the dashboard is one sheet, stacked by
 * year. Publishing a paper in the dashboard adds a sheet here.
 */
export default function PaperStacks({ papers }: { papers: StackPaper[] }) {
  const [active, setActive] = useState<StackPaper | null>(null);

  const years = useMemo(() => {
    const valid = papers.filter((paper) => paper.year > 1900);
    if (valid.length === 0) return [];
    const last = Math.max(...valid.map((paper) => paper.year));
    const first = Math.max(Math.min(...valid.map((paper) => paper.year)), last - 9);
    return Array.from({ length: last - first + 1 }, (_, index) => {
      const year = first + index;
      return {
        year,
        papers: valid
          .filter((paper) => paper.year === year)
          .sort((a, b) => typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type)),
      };
    });
  }, [papers]);

  if (years.length === 0) return null;

  const tallest = Math.max(...years.map((entry) => entry.papers.length));
  const shown = years.reduce((sum, entry) => sum + entry.papers.length, 0);
  const present = typeOrder.filter((type) => years.some((y) => y.papers.some((p) => p.type === type)));

  return (
    <figure className="relative w-full" onMouseLeave={() => setActive(null)}>
      <ul aria-hidden className="mb-7 flex flex-wrap gap-x-6 gap-y-1 text-[0.875rem] text-white/80">
        {present.map((type) => (
          <li key={type} className="flex items-center gap-2.5">
            <span className={cn("h-[7px] w-7", sheetColor[type])} />
            {paperTypeName[type]}
          </li>
        ))}
      </ul>
      <div
        aria-hidden
        className="grid items-end gap-x-[7px] border-b border-white/35 sm:gap-x-3.5"
        style={{ gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))` }}
      >
        {years.map(({ year, papers: sheets }, column) => (
          <div key={year} className="flex flex-col-reverse gap-[3px] pb-[3px]">
            {sheets.map((paper, index) => (
              <Link
                key={paper.id}
                href={`/paper/${paper.slug}`}
                tabIndex={-1}
                prefetch={false}
                onMouseEnter={() => setActive(paper)}
                className="ru-sheet-in relative block [@media(hover:none)]:pointer-events-none"
                style={
                  {
                    "--dx": `${shift(paper.id)}px`,
                    "--delay": `${180 + column * 90 + index * 26}ms`,
                    // Sheets thin out only when a year grows past what fits.
                    height: `clamp(3px, calc(${100 / tallest}cqw * 0.62), 13px)`,
                  } as CSSProperties
                }
              >
                <span
                  data-active={active?.id === paper.id}
                  className={cn("ru-sheet h-full w-full", active?.id === paper.id ? "bg-white" : sheetColor[paper.type])}
                />
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="ru-note grid gap-x-[7px] pt-2 text-center text-[0.6875rem] text-white/75 sm:gap-x-3.5 sm:text-[0.8125rem]"
        style={{ gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))` }}
      >
        {years.map(({ year, papers: sheets }) => (
          <Link
            key={year}
            href={`/published?year=${year}`}
            tabIndex={-1}
            className={cn("group transition-colors hover:text-white", active?.year === year && "text-white")}
          >
            <span className="ru-hoverline">{year}</span>
            <span className="block text-white">{sheets.length}</span>
          </Link>
        ))}
      </div>

      <figcaption className="mt-5 text-[0.9375rem] leading-relaxed text-white/80">
        <div className="lg:min-h-[4.9rem]">
          {active ? (
            <p aria-hidden>
              <span className="font-semibold text-white line-clamp-2">{active.title}</span>
              {paperTypeName[active.type]}, {active.venue ? `${active.venue}, ` : ""}
              {active.year}
            </p>
          ) : (
            <p>
              <span className="font-semibold text-white">Fig. 1.</span> {plural(shown, "published paper")} by year. Each
              sheet is one paper
              <span className="hidden [@media(hover:hover)]:inline">; point at one to read its title</span>.
            </p>
          )}
        </div>
      </figcaption>

      <div className="sr-only">
      <table>
        <caption>Published papers by year</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Papers</th>
          </tr>
        </thead>
        <tbody>
          {years.map(({ year, papers: sheets }) => (
            <tr key={year}>
              <th scope="row">{year}</th>
              <td>{sheets.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
