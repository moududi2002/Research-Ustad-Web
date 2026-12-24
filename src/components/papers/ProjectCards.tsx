import HoverFilm from "@/components/ui/HoverFilm";
import { cn } from "@/lib/cn";
import { filmsOf } from "@/lib/fieldFilm";
import { authorLine } from "@/lib/format";
import { researchAreas } from "@/lib/researchAreas";
import type { Paper } from "@/lib/types";
import Link from "next/link";

/** Studies in progress as cards, each under the film of its field. With an odd number, the first one runs full width. */
export default function ProjectCards({ papers }: { papers: Paper[] }) {
  const films = filmsOf(papers, "flask");
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {papers.map((paper, index) => {
        const wide = index === 0 && papers.length % 2 === 1;
        const fields = researchAreas.filter((area) => paper.fields.includes(area.key)).map((area) => area.name);
        return (
          <li key={paper.id} className={cn(wide && "md:col-span-2")}>
            <Link
              href={`/paper/${paper.slug}`}
              className={cn("group flex h-full flex-col bg-ru-mist", wide && "md:grid md:grid-cols-2")}
            >
              <span className={cn("relative block overflow-hidden bg-ru-navy", wide ? "aspect-[16/9] md:aspect-auto md:min-h-[21rem]" : "aspect-[16/8]")}>
                <HoverFilm film={films[paper.id]} sizes="(min-width: 1024px) 900px, 640px" />
              </span>
              <span className={cn("flex grow flex-col p-6 sm:p-8", wide && "md:justify-center lg:p-12")}>
                {fields.length > 0 && <span className="text-[0.9375rem] font-semibold text-ru-gold-ink">{fields.slice(0, 2).join(", ")}</span>}
                <span className={cn("mt-2 text-ru-navy", wide ? "ru-title" : "ru-h3")}>
                  <span className="ru-hoverline">{paper.title}</span>
                </span>
                {paper.authors.length > 0 && (
                  <span className="mt-3 text-[0.9375rem] leading-relaxed text-ru-muted">
                    {authorLine(paper.authors.map((author) => author.name))}
                  </span>
                )}
                {paper.venue && <span className="ru-serif-italic mt-2 text-[0.9375rem]">{paper.venue}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
