"use client";

import type { Paper } from "@/lib/types";
import { cn } from "@/lib/cn";
import PaperRow from "@/components/papers/PaperRow";
import { useState } from "react";

const filters = [
  { key: "all", label: "Latest" },
  { key: "journal", label: "Journal articles" },
  { key: "conference", label: "Conference papers" },
] as const;

export default function PublicationList({ lists }: { lists: Record<"all" | "journal" | "conference", Paper[]> }) {
  const [filter, setFilter] = useState<keyof typeof lists>("all");
  const available = filters.filter(({ key }) => lists[key].length > 0);

  return (
    <div>
      {available.length > 2 && (
        <div role="group" aria-label="Filter publications" className="flex flex-wrap gap-x-8 gap-y-1">
          {available.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors",
                filter === key
                  ? "border-ru-gold text-ru-navy"
                  : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <ol key={filter} className="ru-pop mt-4 border-t-2 border-ru-navy">
        {lists[filter].map((paper) => (
          <PaperRow key={paper.id} paper={paper} compact />
        ))}
      </ol>
    </div>
  );
}
