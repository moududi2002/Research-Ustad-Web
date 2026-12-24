import HeroFilm from "@/components/ui/HeroFilm";
import { cn } from "@/lib/cn";
import { isCentred, type Film } from "@/lib/film";
import type { ReactNode } from "react";

/** Title and film on the left, form on the right; on phones the film sits between the two. */
export default function AuthFrame({
  title,
  lead,
  film,
  children,
}: {
  title: string;
  lead: string;
  /** The login page has a tall film of its own; the others use one with its subject in the middle. */
  film?: Film;
  children: ReactNode;
}) {
  return (
    <div className="grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-2">
      <div className="ru-dark relative overflow-hidden bg-ru-navy px-5 pb-60 pt-12 text-white sm:px-8 sm:pb-80 lg:px-12 lg:py-16 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))]">
        <HeroFilm
          film={film ?? "home-tall"}
          tall={film ? undefined : "book"}
          className={cn(
            "inset-x-0 bottom-0 h-60 object-cover sm:h-80",
            film ? cn("lg:h-[70%]", !isCentred(film) && "object-[82%_100%]") : "object-right lg:inset-0 lg:h-full lg:object-bottom"
          )}
        />
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 hidden bg-linear-to-b from-ru-navy to-transparent lg:block",
            film ? "from-30% to-45%" : "from-20% to-55%"
          )}
        />
        <div className="relative">
          <h1 className="ru-h1 max-sm:text-[2.25rem]">{title}</h1>
          <p className="ru-lead mt-5 max-w-[30rem] text-white/85">{lead}</p>
        </div>
      </div>
      <div className="flex items-center px-5 py-14 sm:px-8 lg:px-20 lg:py-20">
        <div className="mx-auto w-full max-w-[27rem] lg:mx-0">{children}</div>
      </div>
    </div>
  );
}
