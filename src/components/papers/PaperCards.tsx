import HoverFilm from "@/components/ui/HoverFilm";
import { cn } from "@/lib/cn";
import { filmsOf } from "@/lib/fieldFilm";
import type { Paper } from "@/lib/types";
import Link from "next/link";

/** Papers as small cards, each under the film of its field. */
export default function PaperCards({ papers, className }: { papers: Paper[]; className?: string }) {
  const films = filmsOf(papers, "stacks");
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", papers.length === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4", className)}>
      {papers.map((paper) => (
        <li key={paper.id}>
          <Link href={`/paper/${paper.slug}`} className="group flex h-full flex-col bg-white">
            <span className="relative block aspect-[16/8] overflow-hidden bg-ru-navy">
              <HoverFilm film={films[paper.id]} sizes="400px" />
            </span>
            <span className="flex grow flex-col p-6">
              <span className="font-semibold leading-snug text-ru-navy">
                <span className="ru-hoverline">{paper.title}</span>
              </span>
              <span className="mt-auto block pt-4 text-[0.875rem] text-ru-muted">
                {[paper.venue, paper.year].filter(Boolean).join(", ")}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
