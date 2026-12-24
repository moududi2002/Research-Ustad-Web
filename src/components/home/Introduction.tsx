import CountUp from "@/components/ui/CountUp";
import HeroFilm from "@/components/ui/HeroFilm";
import { MoreLink, Wrap } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";

export interface Totals {
  published: number;
  ongoing: number;
  people: number;
  conferencePapers: number;
}

export default function Introduction({ totals }: { totals: Totals }) {
  const rows = [
    { value: totals.published, label: "Published papers", note: "Journal articles, conference papers and chapters" },
    { value: totals.conferencePapers, label: "Conference papers", note: "Presented and published in proceedings" },
    { value: totals.ongoing, label: "Ongoing projects", note: "Studies our members are working on now" },
    { value: totals.people, label: "Researchers and mentors", note: "Leads, advisors, mentors and associates" },
  ].filter((row) => row.value > 0);

  return (
    <section id="about" className="pb-20 lg:pb-28">
      {/* The figures sit half on the hero, so they are the first thing met on the way down */}
      {rows.length > 0 && (
        <Wrap>
          <dl
            id="impact"
            className="relative z-10 -mt-10 grid grid-cols-2 gap-px border-t-[3px] border-ru-gold bg-ru-line shadow-[0_28px_60px_-34px_rgb(7_31_68/0.55)] lg:-mt-14 lg:grid-cols-4"
          >
            {rows.map((row) => (
              <div key={row.label} className="flex flex-col-reverse justify-end bg-white px-5 py-6 sm:px-8 sm:py-8">
                <dt>
                  <span className="block font-semibold leading-snug text-ru-navy">{row.label}</span>
                  <span className="mt-1 block text-[0.875rem] leading-snug text-ru-muted sm:text-[0.9375rem]">
                    {row.note}
                  </span>
                </dt>
                <dd className="mb-3 font-ru-display text-[clamp(2.75rem,2.1rem+2.2vw,4.25rem)] leading-none tracking-[-0.04em] text-ru-navy">
                  <CountUp value={row.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Wrap>
      )}

      <Wrap className="grid items-center gap-x-10 gap-y-6 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-6">
          <h2 className="ru-h2 text-ru-navy">
            A research and academic development organization, open to every
            motivated scholar.
          </h2>
          <p className="ru-lead mt-7 max-w-[36rem]">
            Research Ustad is an interdisciplinary platform for students,
            researchers and scholars at different stages of their academic
            journeys. We bring together experienced mentors, academic advisors and
            research associates for knowledge sharing, practical learning and
            research collaboration.
          </p>
          <MoreLink href="/about-us" className="mt-6 text-ru-navy">
            More about Research Ustad
          </MoreLink>
        </div>
        {/* Scholars climbing a staircase of papers towards a flag */}
        <div className="relative aspect-[6/5] lg:col-span-6">
          <HeroFilm
            film="stairs"
            lazy
            className="inset-0 object-contain"
            buttonClassName="bottom-0 left-0 border-ru-navy/30 bg-white text-ru-navy hover:border-ru-navy hover:bg-ru-navy hover:text-white sm:left-0 lg:bottom-0 lg:left-0"
          />
        </div>
      </Wrap>

      <Wrap className="mt-12 lg:mt-16">
        <Reveal className="grid lg:grid-cols-2">
          <div className="bg-ru-mist p-7 sm:p-10 lg:p-14">
            <h3 className="ru-title text-ru-navy">Our mission</h3>
            <p className="mt-5 max-w-[34rem]">
              To empower aspiring researchers through accessible research
              education, structured mentorship and meaningful collaboration, and to
              promote ethical and responsible academic practice.
            </p>
          </div>
          <div className="bg-ru-gold p-7 text-ru-navy-deep sm:p-10 lg:p-14">
            <h3 className="ru-title">Our vision</h3>
            <p className="mt-5 max-w-[34rem]">
              A globally connected research community where knowledge, opportunities
              and academic guidance are accessible to everyone, whatever their
              background.
            </p>
          </div>
        </Reveal>
      </Wrap>
    </section>
  );
}
