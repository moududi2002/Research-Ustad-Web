import PaperReveal from "@/components/about/PaperReveal";
import ReadAlong from "@/components/about/ReadAlong";
import HeroFilm from "@/components/ui/HeroFilm";
import Portrait from "@/components/ui/Portrait";
import { MoreLink } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { Film } from "@/lib/film";
import type { Member } from "@/lib/types";

/** A message from one of the officers: portrait, opening words and a film on one panel, the rest beneath it. */
export default function LeaderMessage({
  heading,
  name,
  role,
  member,
  film,
  filmClassName,
  paragraphs,
  mirrored = false,
}: {
  heading: string;
  name: string;
  role: string;
  /** The officer's record in the dashboard; it supplies the photo and the profile link. */
  member?: Member;
  film: Film;
  filmClassName?: string;
  paragraphs: string[];
  /** Portrait on the right instead of the left. */
  mirrored?: boolean;
}) {
  const [opening, ...rest] = paragraphs;
  return (
    <article>
      <div className="ru-dark grid bg-ru-navy text-white md:grid-cols-12">
        <PaperReveal className={cn("md:col-span-5 lg:col-span-4", mirrored && "md:order-3")}>
          <Portrait
            src={member?.photo}
            name={name}
            sizes="(max-width: 767px) 92vw, 440px"
            className="aspect-square md:aspect-auto md:h-full md:min-h-[27rem] lg:min-h-[32rem]"
          />
        </PaperReveal>
        <div className={cn("flex flex-col justify-center p-7 sm:p-10 md:col-span-7 lg:col-span-5 lg:py-14", mirrored ? "md:order-2 lg:pl-4 lg:pr-12" : "lg:pl-12 lg:pr-4")}>
          <h3 className="font-semibold text-ru-gold">{heading}</h3>
          <blockquote className="mt-5 font-ru-display text-[clamp(1.35rem,1.15rem+0.75vw,1.8rem)] leading-[1.5] tracking-[-0.015em]">
            <ReadAlong>{opening}</ReadAlong>
          </blockquote>
          <div className="mt-8 border-l-[3px] border-ru-gold pl-5">
            <p className="text-[1.125rem] font-semibold">{name}</p>
            <p className="text-white/80">{role}</p>
          </div>
          {member && (
            <MoreLink href={`/team-members/${member.slug}`} className="mt-5 self-start text-white">
              View profile
            </MoreLink>
          )}
        </div>
        <div className={cn("relative hidden overflow-hidden lg:col-span-3 lg:block", mirrored && "md:order-1")}>
          <HeroFilm
            film={film}
            lazy
            className={cn("ru-film-side inset-0 object-cover", filmClassName)}
            buttonClassName="bottom-4 left-4 sm:left-4 lg:bottom-4 lg:left-4"
          />
        </div>
      </div>
      <div className="grid gap-x-12 gap-y-5 bg-white p-7 sm:p-10 lg:grid-cols-3 lg:p-12">
        {rest.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>
    </article>
  );
}
