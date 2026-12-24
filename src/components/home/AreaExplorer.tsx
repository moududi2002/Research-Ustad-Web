"use client";

import HeroFilm from "@/components/ui/HeroFilm";
import type { Film } from "@/lib/film";
import { MoreLink } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

export interface Area {
  key: string;
  film: Film;
  name: string;
  description: string;
  topics: string[];
  /** All published papers in this field; `papers` holds the newest three. */
  total: number;
  papers: { id: string; slug: string; title: string; venue: string; year: number }[];
}

/** Six fields as tabs around one stage: choosing a field changes the film, the text and the papers. */
export default function AreaExplorer({ areas }: { areas: Area[] }) {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const area = areas[open];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? areas.length - 1 : step ? (open + step + areas.length) % areas.length : -1;
    if (next < 0) return;
    event.preventDefault();
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-10 grid gap-x-10 lg:mt-12 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Research fields"
        onKeyDown={onKeyDown}
        className="ru-rail -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:block lg:self-center lg:overflow-visible lg:p-0"
      >
        {areas.map((item, index) => {
          const active = index === open;
          return (
            <button
              key={item.key}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`field-${item.key}`}
              aria-selected={active}
              aria-controls="field-panel"
              tabIndex={active ? 0 : -1}
              onClick={(event) => {
                setOpen(index);
                if (window.innerWidth < 1024)
                  event.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer whitespace-nowrap border px-4 text-[0.9375rem] font-semibold transition-[color,background-color,border-color,padding] duration-300 ease-ru",
                "lg:block lg:w-full lg:border-0 lg:border-l-[3px] lg:py-3.5 lg:pr-0 lg:text-left lg:font-ru-display lg:text-[clamp(1.25rem,0.9rem+0.95vw,1.7rem)] lg:font-normal lg:leading-snug lg:tracking-[-0.02em]",
                active
                  ? "border-ru-gold bg-ru-gold text-ru-navy-deep lg:bg-transparent lg:pl-7 lg:text-white"
                  : "border-white/35 text-white/85 hover:border-white hover:text-white lg:border-white/20 lg:pl-5 lg:text-white/65 lg:hover:pl-7"
              )}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div className="relative mt-4 aspect-[3/2] lg:col-span-8 lg:mt-0">
        <HeroFilm
          key={area.film}
          film={area.film}
          lazy
          className="ru-film-float inset-0 object-cover"
          buttonClassName="bottom-0 left-0 sm:left-0 lg:bottom-4 lg:left-auto lg:right-0"
        />
      </div>

      <div
        role="tabpanel"
        id="field-panel"
        aria-labelledby={`field-${area.key}`}
        className="mt-6 border-t border-white/20 pt-8 lg:col-span-12 lg:mt-4 lg:min-h-[15rem]"
      >
        <div key={area.key} className="ru-pop grid gap-x-10 gap-y-9 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="ru-lead">{area.description}</p>
            <p className="mt-3 text-white/75">{area.topics.join(", ")}</p>
            {area.total > 0 && (
              <MoreLink href={`/published?field=${area.key}`} className="mt-4">
                {area.total === 1 ? "The paper in this field" : `All ${area.total} papers in this field`}
              </MoreLink>
            )}
          </div>
          {area.papers.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-7 md:grid-cols-3 lg:col-span-8">
              {area.papers.map((paper) => (
                <li key={paper.id}>
                  <Link href={`/paper/${paper.slug}`} className="group block">
                    <span className="block text-[0.875rem] text-ru-gold">
                      {[paper.venue, paper.year].filter(Boolean).join(", ")}
                    </span>
                    <span className="mt-2 block font-semibold leading-snug">
                      <span className="ru-hoverline">{paper.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-white/75 lg:col-span-8">Papers in this field will appear here once they are published.</p>
          )}
        </div>
      </div>
    </div>
  );
}
