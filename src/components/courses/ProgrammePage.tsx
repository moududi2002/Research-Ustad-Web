import FilmBand from "@/components/ui/FilmBand";
import type { Film } from "@/lib/film";
import HoverFilm from "@/components/ui/HoverFilm";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import Programmes from "./Programmes";

/** A programme that has been announced but has not opened yet. */
export default function ProgrammePage({
  title,
  film,
  lead,
  topics,
}: {
  title: string;
  film: Film;
  lead: string;
  topics: { film: Film; name: string; text: string }[];
}) {
  return (
    <>
      <PageHeader
        film={film}
        crumbs={[{ name: "Academy", href: "/course" }, { name: title }]}
        title={title}
        lead={lead}
        kicker="Coming soon"
      />
      <Wrap className="py-20 lg:py-28">
        <h2 className="ru-h2 text-ru-navy">What it will cover</h2>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
          {topics.map((topic) => (
            <li key={topic.name} data-film-host className="ru-dark flex flex-col bg-ru-navy text-white">
              <span className="relative block aspect-[16/10] overflow-hidden">
                <HoverFilm film={topic.film} />
              </span>
              <div className="p-6 pt-4 sm:p-7 sm:pt-4">
                <h3 className="ru-h3">{topic.name}</h3>
                <p className="mt-2 text-[0.9688rem] text-white/80">{topic.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 lg:mt-24">
          <FilmBand film="plane" title="Opening soon">
            <p className="ru-lead mt-5 max-w-[32rem]">
              We are preparing this programme now. Tell us you are interested and we will write to you when it opens.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Tell us you are interested</ButtonLink>
              <ButtonLink href="/course" tone="outline">
                See today&apos;s courses
              </ButtonLink>
            </div>
          </FilmBand>
        </div>

        <h2 className="ru-h2 mt-20 text-ru-navy lg:mt-28">Also in preparation</h2>
        <div className="mt-9">
          <Programmes except={title} />
        </div>
      </Wrap>
    </>
  );
}
