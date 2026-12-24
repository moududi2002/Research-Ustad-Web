import type { ReactNode } from "react";
import HeroFilm from "./HeroFilm";
import type { Film } from "@/lib/film";

/** A film on one side and a message on the other, for the turn at the end of a page. */
export default function FilmBand({ film, title, children }: { film: Film; title: string; children: ReactNode }) {
  return (
    <section className="grid lg:grid-cols-12">
      <div className="ru-dark relative min-h-[16rem] overflow-hidden bg-ru-navy sm:min-h-[21rem] lg:col-span-6">
        <HeroFilm
          film={film}
          lazy
          className="inset-0 object-cover object-right"
          buttonClassName="bottom-4 left-4 sm:left-4 lg:bottom-4 lg:left-4"
        />
      </div>
      <div className="flex flex-col justify-center bg-ru-gold p-7 text-ru-navy-deep sm:p-10 lg:col-span-6 lg:p-14">
        <h2 className="ru-h2">{title}</h2>
        {children}
      </div>
    </section>
  );
}
