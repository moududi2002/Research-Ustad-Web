import CountUp from "@/components/ui/CountUp";
import { MoreLink, Section } from "@/components/ui/primitives";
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
    <Section number="01" name="Introduction" id="about">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">
        A research and academic development organization, open to every
        motivated scholar.
      </h2>

      <div className="mt-10 grid gap-x-14 gap-y-10 lg:mt-14 lg:grid-cols-10">
        <p className="ru-lead lg:col-span-4">
          Research Ustad is an interdisciplinary platform for students,
          researchers and scholars at different stages of their academic
          journeys. We bring together experienced mentors, academic advisors and
          research associates for knowledge sharing, practical learning and
          research collaboration.
        </p>
        <div className="lg:col-span-3">
          <h3 className="ru-h3 text-ru-navy">Our mission</h3>
          <p className="mt-3 text-ru-muted">
            To empower aspiring researchers through accessible research
            education, structured mentorship and meaningful collaboration, and to
            promote ethical and responsible academic practice.
          </p>
        </div>
        <div className="lg:col-span-3">
          <h3 className="ru-h3 text-ru-navy">Our vision</h3>
          <p className="mt-3 text-ru-muted">
            A globally connected research community where knowledge, opportunities
            and academic guidance are accessible to everyone, whatever their
            background.
          </p>
        </div>
      </div>
      <MoreLink href="/about-us" className="mt-8 text-ru-navy">
        More about Research Ustad
      </MoreLink>

      {rows.length > 0 && (
        <Reveal className="mt-16 lg:mt-24">
          <dl
            id="impact"
            className="grid grid-cols-2 border-t-2 border-ru-navy lg:grid-cols-4"
          >
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col-reverse justify-end border-b border-ru-line py-6 pr-4 sm:py-7 sm:pr-8 lg:border-b-2 lg:border-ru-navy lg:py-9"
              >
                <dt>
                  <span className="block font-semibold text-ru-navy">{row.label}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-ru-muted">{row.note}</span>
                </dt>
                <dd className="mb-5 font-ru-display text-[clamp(3rem,2.2rem+2.6vw,4.75rem)] leading-none tracking-[-0.04em] text-ru-navy">
                  <CountUp value={row.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </Section>
  );
}
