"use client";

import { cn } from "@/lib/cn";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Fragment, useState } from "react";

export interface Area {
  name: string;
  description: string;
  topics: string[];
  papers: { id: string; title: string; venue: string; year: number }[];
}

/**
 * One list, two layouts: an accordion on small screens; on wide screens the
 * open area is placed in the second column beside the full list.
 */
export default function AreaExplorer({ areas }: { areas: Area[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div
      className="lg:grid lg:grid-cols-10 lg:gap-x-14"
      style={{ gridTemplateRows: `repeat(${areas.length}, auto) 1fr` }}
    >
      {areas.map((area, index) => {
        const active = open === index;
        return (
          <Fragment key={area.name}>
            <h3 className="border-b border-ru-line first:border-t lg:col-span-5 lg:col-start-1">
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`area-${index}`}
                onClick={() => setOpen(index)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-ru-display text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-snug tracking-[-0.02em] transition-[color,padding] duration-300 ease-ru",
                  active ? "text-ru-navy lg:pl-5" : "text-ru-muted hover:text-ru-navy lg:hover:pl-2"
                )}
              >
                {area.name}
                <Plus
                  aria-hidden
                  className={cn(
                    "size-5 shrink-0 text-ru-rose-ink transition-transform duration-300 ease-ru",
                    active && "rotate-45 lg:rotate-0 lg:opacity-0"
                  )}
                />
              </button>
            </h3>
            <div
              id={`area-${index}`}
              hidden={!active}
              className="pb-10 pt-5 lg:col-span-5 lg:col-start-6 lg:row-start-1 lg:row-end-[-1] lg:border-t-2 lg:border-ru-navy lg:pb-0 lg:pt-7"
            >
              <div className={cn(active && "ru-pop")}>
                <p className="ru-lead text-ru-ink">{area.description}</p>
                <p className="mt-3 text-ru-muted">{area.topics.join(", ")}</p>
                {area.papers.length > 0 && (
                  <>
                    <p className="mt-8 font-semibold text-ru-navy">Recent papers in this area</p>
                    <ul className="mt-2">
                      {area.papers.map((paper) => (
                        <li key={paper.id} className="border-t border-ru-line first:border-t-0">
                          <Link href={`/paper/${paper.id}`} className="group block py-3.5">
                            <span className="ru-hoverline leading-snug">{paper.title}</span>
                            <span className="mt-1 block text-[0.875rem] text-ru-muted">
                              {[paper.venue, paper.year].filter(Boolean).join(", ")}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
