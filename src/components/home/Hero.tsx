import HeroFilm from "@/components/ui/HeroFilm";
import { ButtonLink, Wrap } from "@/components/ui/primitives";

/** Loose papers gather into a book, a globe and a graduation cap. */
export default function Hero() {
  return (
    <section className="ru-dark relative overflow-hidden bg-ru-navy text-white">
      <HeroFilm
        film="home"
        tall="home-tall"
        className="inset-0 object-cover object-bottom lg:object-[54%_50%] xl:object-[72%_50%]"
        buttonClassName="bottom-16 lg:bottom-[5.5rem]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-ru-navy via-ru-navy/70 via-40% to-transparent to-60% lg:bg-linear-to-r lg:from-ru-navy lg:via-ru-navy/75 lg:via-35% lg:to-transparent lg:to-65%"
      />
      <Wrap className="relative flex items-start pb-[max(28rem,80vw)] pt-12 sm:pt-16 lg:min-h-[max(38rem,calc(100svh-7.25rem))] lg:items-center lg:pb-32 lg:pt-16">
        <div>
          <h1 className="ru-h1">
            <span className="block whitespace-nowrap">Empowering Minds.</span>
            <span className="block whitespace-nowrap">Advancing Research.</span>
            <span className="block whitespace-nowrap">Shaping Tomorrow.</span>
          </h1>
          <p className="ru-lead mt-7 max-w-[33rem] text-white/85">
            Building a global academic community through research education,
            scientific collaboration, innovation, and professional mentorship.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/allpapers" tone="gold">
              Explore Research
            </ButtonLink>
            <ButtonLink href="/team-members" tone="outline-light">
              Meet Our Scholars
            </ButtonLink>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
