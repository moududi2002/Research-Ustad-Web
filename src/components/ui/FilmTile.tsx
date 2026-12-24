import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Film } from "@/lib/film";
import HoverFilm from "./HoverFilm";

/** A linked picture that comes to life when it is pointed at or focused. `figure` puts a large number on it. */
export default function FilmTile({
  film,
  href,
  title,
  text,
  note,
  figure,
  className,
}: {
  film: Film;
  href: string;
  title: string;
  text: string;
  note?: string;
  figure?: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("ru-dark group flex h-full flex-col bg-ru-navy text-white", className)}>
      <span className="relative block aspect-[16/10] overflow-hidden">
        <HoverFilm film={film} />
      </span>
      <span className="relative flex grow flex-col p-6 pt-4 sm:p-7 sm:pt-4">
        {figure && (
          <span className="mb-2 block font-ru-display text-[clamp(2.75rem,2.2rem+1.8vw,3.75rem)] leading-none tracking-[-0.04em]">
            {figure}
          </span>
        )}
        <span className="flex items-center justify-between gap-4">
          <span className="ru-h3">{title}</span>
          <ArrowRight
            aria-hidden
            className="size-5 shrink-0 text-ru-gold transition-transform duration-300 ease-ru group-hover:translate-x-1.5"
          />
        </span>
        <span className={cn("mt-2 text-[0.9375rem] leading-relaxed text-white/80", note && "mb-5")}>{text}</span>
        {note && <span className="mt-auto text-[0.875rem] font-semibold text-ru-gold">{note}</span>}
      </span>
    </Link>
  );
}
