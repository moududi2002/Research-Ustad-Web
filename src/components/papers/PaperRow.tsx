import { cn } from "@/lib/cn";
import { authorLine } from "@/lib/format";
import type { Paper } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const shortType = { journal: "Journal", conference: "Conference", "book chapter": "Chapter" };

/** One paper in a list: date and kind in the margin, title and authors, then where it appeared. */
export default function PaperRow({ paper, compact = false }: { paper: Paper; compact?: boolean }) {
  const published = paper.status === "published";
  return (
    <li
      className={cn(
        "grid gap-x-10 gap-y-2.5 border-b border-ru-line py-7",
        compact ? "xl:grid-cols-[7rem_1fr] xl:gap-x-6" : "lg:grid-cols-10 lg:py-8"
      )}
    >
      <p className={cn("ru-note text-ru-muted", compact ? "xl:pt-1.5" : "lg:col-span-2 lg:pt-1.5")}>
        {paper.year || ""}
        <span className={cn("ml-3", compact ? "xl:ml-0 xl:block" : "lg:ml-0 lg:block")}>
          {published ? shortType[paper.type] : "In progress"}
          {published && paper.rank && `, ${paper.rank}`}
        </span>
      </p>
      <div className={compact ? undefined : "lg:col-span-6"}>
        <h3 className="ru-h3 text-ru-navy">
          <Link href={`/paper/${paper.slug}`} className="ru-hoverline">
            {paper.title}
          </Link>
        </h3>
        {paper.authors.length > 0 && (
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ru-muted">
            {authorLine(paper.authors.map((author) => author.name))}
          </p>
        )}
      </div>
      <div className={cn("text-[0.9375rem]", compact ? "xl:col-start-2" : "lg:col-span-2 lg:pt-1")}>
        {paper.venue && <p className="ru-serif-italic leading-snug text-ru-ink">{paper.venue}</p>}
        {paper.link && (
          <a
            href={paper.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-1.5 inline-flex min-h-8 items-center gap-1.5 font-semibold text-ru-gold-ink"
          >
            <span className="ru-link">{paper.doi ? "Open DOI" : "Read paper"}</span>
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only">for {paper.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}
