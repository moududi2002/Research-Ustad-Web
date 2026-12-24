"use client";

import { buttonClass, EmptyNote } from "@/components/ui/primitives";
import { plural } from "@/lib/format";
import { researchAreas } from "@/lib/researchAreas";
import type { Paper } from "@/lib/types";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import HoverFilm from "@/components/ui/HoverFilm";
import PaperRow from "./PaperRow";

const STEP = 12;
const blank = { q: "", field: "", type: "", year: "", status: "" };
type Filters = typeof blank;

const typeOptions = [
  { value: "journal", name: "Journal articles" },
  { value: "conference", name: "Conference papers" },
  { value: "book chapter", name: "Book chapters" },
];

/**
 * Search and filters over a list of papers. The choices are kept in the
 * address, so a filtered list can be bookmarked or shared.
 */
export default function PaperBrowser({
  papers,
  showStatus = false,
  empty,
}: {
  papers: Paper[];
  showStatus?: boolean;
  empty: string;
}) {
  const [filters, setFilters] = useState<Filters>(blank);
  const [shown, setShown] = useState(STEP);
  const ready = useRef(false);

  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      setFilters(Object.fromEntries(Object.keys(blank).map((key) => [key, params.get(key) ?? ""])) as Filters);
      ready.current = true;
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const update = (change: Partial<Filters>) => {
    const next = { ...filters, ...change };
    setFilters(next);
    setShown(STEP);
    if (!ready.current) return;
    const params = new URLSearchParams(Object.entries(next).filter(([, value]) => value));
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  };

  const results = useMemo(() => {
    const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    return papers.filter((paper) => {
      if (filters.field && !paper.fields.includes(filters.field)) return false;
      if (filters.type && paper.type !== filters.type) return false;
      if (filters.year && String(paper.year) !== filters.year) return false;
      if (filters.status && (paper.status === "published" ? "published" : "ongoing") !== filters.status) return false;
      if (words.length === 0) return true;
      const text = [paper.title, paper.venue, paper.year, paper.doi, ...paper.authors.map((a) => a.name)]
        .join(" ")
        .toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [papers, filters]);

  const years = useMemo(
    () => [...new Set(papers.map((paper) => paper.year).filter(Boolean))].sort((a, b) => b - a),
    [papers]
  );
  const types = typeOptions.filter((option) => papers.some((paper) => paper.type === option.value));
  const fields = researchAreas.filter((area) => papers.some((paper) => paper.fields.includes(area.key)));
  const filtered = Object.values(filters).some(Boolean);

  if (papers.length === 0) return <EmptyNote title={empty} />;

  const select = (key: keyof Filters, label: string, all: string, options: { value: string; name: string }[]) =>
    options.length > 1 && (
      <label className="min-w-0 flex-1 lg:w-44 lg:flex-none">
        <span className="mb-1.5 block text-[0.875rem] font-semibold text-ru-navy">{label}</span>
        <select value={filters[key]} onChange={(event) => update({ [key]: event.target.value })} className="ru-field-box min-h-14">
          <option value="">{all}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.name}
            </option>
          ))}
        </select>
      </label>
    );

  return (
    <div>
      {fields.length > 2 && (
        <div
          role="group"
          aria-label="Filter by field"
          className="ru-rail -mx-5 mb-8 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:mb-10 lg:grid lg:grid-cols-6 lg:px-0"
        >
          {fields.map((area) => {
            const active = filters.field === area.key;
            return (
              <button
                key={area.key}
                type="button"
                aria-pressed={active}
                onClick={() => update({ field: active ? "" : area.key })}
                className={cn(
                  "ru-dark group relative flex aspect-[5/6] w-[44%] max-w-[12rem] shrink-0 cursor-pointer snap-start flex-col justify-end overflow-hidden bg-ru-navy p-4 text-left text-white outline-offset-[3px] transition-shadow duration-300 lg:w-auto lg:max-w-none",
                  active ? "shadow-[inset_0_-6px_0_0_#d9a441]" : filters.field && "opacity-75 hover:opacity-100"
                )}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[66%]">
                  <HoverFilm film={area.film} sizes="320px" />
                </span>
                <span className="relative font-ru-display text-[1.0625rem] leading-snug">{area.name}</span>
                <span className={cn("relative mt-1 text-[0.875rem]", active ? "font-semibold text-ru-gold" : "text-white/75")}>
                  {plural(papers.filter((paper) => paper.fields.includes(area.key)).length, "paper")}
                </span>
              </button>
            );
          })}
        </div>
      )}
      <form role="search" onSubmit={(event) => event.preventDefault()} className="gap-4 max-lg:space-y-5 lg:flex lg:items-end">
        <label className="relative block grow">
          <span className="sr-only">Search papers by title, author, venue or DOI</span>
          <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ru-muted" />
          <input
            type="search"
            value={filters.q}
            onChange={(event) => update({ q: event.target.value })}
            placeholder="Title, author, venue or DOI"
            className="ru-field-box min-h-14 pl-12 text-[1.0625rem]"
          />
        </label>
        <div className="grid grid-cols-2 gap-4 lg:flex">
          {select("type", "Type", "All types", types)}
          {select("year", "Year", "All years", years.map((year) => ({ value: String(year), name: String(year) })))}
          {showStatus &&
            select("status", "Status", "Any status", [
              { value: "published", name: "Published" },
              { value: "ongoing", name: "In progress" },
            ])}
        </div>
      </form>

      <h2 className="sr-only">Papers</h2>
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b-2 border-ru-navy pb-3">
        <p role="status" className="font-semibold text-ru-navy">
          {plural(results.length, "paper")}
          {filtered && <span className="font-normal text-ru-muted"> of {papers.length}</span>}
        </p>
        {filtered && (
          <button type="button" onClick={() => update(blank)} className="ru-link cursor-pointer text-[0.9375rem] font-semibold text-ru-gold-ink">
            Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ol>
          {results.slice(0, shown).map((paper) => (
            <PaperRow key={paper.id} paper={paper} />
          ))}
        </ol>
      ) : (
        <p className="border-b border-ru-line py-12 text-ru-muted">
          No paper matches these filters. Try fewer words or clear the filters.
        </p>
      )}
      {shown < results.length && (
        <button type="button" onClick={() => setShown(shown + STEP)} className={buttonClass("outline", "mt-10 w-full cursor-pointer sm:w-auto")}>
          Show {Math.min(STEP, results.length - shown)} more papers
        </button>
      )}
    </div>
  );
}
