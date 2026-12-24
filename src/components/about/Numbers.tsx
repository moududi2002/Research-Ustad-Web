import CountUp from "@/components/ui/CountUp";
import FilmTile from "@/components/ui/FilmTile";
import HeroFilm from "@/components/ui/HeroFilm";
import { MoreLink, Wrap } from "@/components/ui/primitives";
import { paperTypeName } from "@/lib/format";
import { groupByRole } from "@/lib/people";
import { researchAreas } from "@/lib/researchAreas";
import type { Member, Paper, PaperType } from "@/lib/types";
import Bars from "./Bars";
import GrowthChart from "./GrowthChart";

const typeColor: Record<PaperType, string> = {
  journal: "#c98f27",
  conference: "#4f8fdc",
  "book chapter": "#ffffff",
};

const tile = "min-w-0 bg-ru-navy-deep p-6 sm:p-9";

/** The organization in figures. Everything here is counted from the dashboard's own records. */
export default function Numbers({
  papers,
  members,
  ongoing,
  achievements,
  conferences,
  courses,
}: {
  papers: Paper[];
  members: Member[];
  ongoing: number;
  achievements: number;
  conferences: number;
  courses: number;
}) {
  const years = papers.map((paper) => paper.year).filter((year) => year > 1900);
  let running = papers.length - years.length; // papers without a year still count towards the total
  const growth = years.length
    ? Array.from({ length: Math.max(...years) - Math.min(...years) + 1 }, (_, index) => {
        const year = Math.min(...years) + index;
        const added = years.filter((value) => value === year).length;
        running += added;
        return { year, added, total: running };
      })
    : [];

  const types = (["journal", "conference", "book chapter"] as const)
    .map((type) => ({ type, value: papers.filter((paper) => paper.type === type).length }))
    .filter((item) => item.value > 0);
  const journals = papers.filter((paper) => paper.type === "journal");
  const topRanked = journals.filter((paper) => paper.rank === "Q1").length;
  const fields = researchAreas
    .map((area) => ({
      name: area.name,
      value: papers.filter((paper) => paper.fields.includes(area.key)).length,
      href: `/published?field=${area.key}`,
    }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);

  const more = [
    { film: "flask", figure: ongoing, title: "Ongoing projects", text: "Studies our members are working on now.", href: "/ongoing-projects" },
    { film: "trophy", figure: achievements, title: "Achievements", text: "Awards, rankings, fellowships and acceptances.", href: "/achievements" },
    { film: "globe", figure: conferences, title: "Conference stories", text: "Where members presented their work in person.", href: "/international-conferences" },
    { film: "book", figure: courses, title: "Courses and workshops", text: "For people starting out in research.", href: "/course" },
  ] as const;

  if (papers.length === 0 && members.length === 0) return null;

  return (
    <section id="numbers" className="ru-dark overflow-hidden bg-ru-navy py-20 text-white lg:py-28">
      <Wrap>
        <div className="grid items-center gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="ru-h1">Our work in numbers.</h2>
            <p className="ru-lead mt-6 max-w-[32rem] text-white/85">
              Every figure is counted from our own records, and grows with each paper, person and award we add.
            </p>
          </div>
          <div className="relative mt-4 aspect-[3/2] lg:col-span-6 lg:-my-16">
            <HeroFilm
              film="field-data"
              lazy
              className="ru-film-float inset-0 object-cover"
              buttonClassName="bottom-4 left-0 sm:left-0 lg:bottom-16 lg:left-auto lg:right-0"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-12">
          {papers.length > 0 && (
            <>
              <div className={`${tile} lg:col-span-8`}>
                <h3 className="ru-h3">Published papers</h3>
                <p className="mt-3 text-[clamp(4rem,3rem+4.5vw,7rem)] font-semibold leading-none tracking-[-0.05em]">
                  <CountUp value={papers.length} />
                </p>
                {growth.length > 1 && <GrowthChart points={growth} />}
              </div>

              <div className="grid gap-4 lg:col-span-4">
                <div className={tile}>
                  <h3 className="ru-h3">Where they appeared</h3>
                  <div aria-hidden className="mt-6 flex h-7 gap-0.5">
                    {types.map((item) => (
                      <span
                        key={item.type}
                        title={`${paperTypeName[item.type]}: ${item.value}`}
                        className="min-w-1 rounded-[4px]"
                        style={{ flexGrow: item.value, flexBasis: 0, background: typeColor[item.type] }}
                      />
                    ))}
                  </div>
                  <dl className="mt-5 space-y-2.5">
                    {types.map((item) => (
                      <div key={item.type} className="flex items-center gap-3">
                        <span aria-hidden className="size-3 rounded-[3px]" style={{ background: typeColor[item.type] }} />
                        <dt className="grow text-white/85">
                          {paperTypeName[item.type]}
                          {item.value > 1 && "s"}
                        </dt>
                        <dd className="font-semibold tabular-nums">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                {topRanked > 0 && (
                  <div className={`${tile} flex flex-col justify-end`}>
                    <p className="text-[clamp(2.75rem,2.2rem+1.8vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">
                      <CountUp value={topRanked} />
                    </p>
                    <h3 className="ru-h3 mt-3">In Q1 journals</h3>
                    <p className="mt-2 text-[0.9375rem] text-white/80">
                      Out of {journals.length} journal articles. Q1 is the top quarter of journals in a field.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          {fields.length > 0 && (
            <div className={`${tile} lg:col-span-5`}>
              <h3 className="ru-h3">Papers by field</h3>
              <p className="mb-5 mt-1.5 text-[0.9375rem] text-white/75">A paper can belong to more than one field.</p>
              <Bars items={fields} />
            </div>
          )}

          {members.length > 0 && (
            <div className={`${tile} flex flex-col lg:col-span-7`}>
              <h3 className="ru-h3">{members.length} people, one team</h3>
              <p className="mt-1.5 text-[0.9375rem] text-white/75">Each figure is one person.</p>
              <dl className="mt-6 space-y-4">
                {groupByRole(members).map((role) => (
                  <div key={role.key} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 sm:grid-cols-[11rem_1fr_auto]">
                    <dt className="text-white/85">{role.members.length === 1 ? role.key : role.many}</dt>
                    <dd className="order-last col-span-full flex flex-wrap gap-1 sm:order-none sm:col-span-1" aria-hidden>
                      {role.members.map((member) => (
                        <svg key={member.id} viewBox="0 0 20 24" className="h-[1.6rem] w-[1.33rem] fill-[#4f8fdc]">
                          <circle cx="10" cy="6" r="5" />
                          <path d="M0 24c0-7 4-11 10-11s10 4 10 11z" />
                        </svg>
                      ))}
                    </dd>
                    <dd className="text-right font-semibold tabular-nums">{role.members.length}</dd>
                  </div>
                ))}
              </dl>
              <MoreLink href="/team-members" className="mt-auto self-start pt-8">
                Meet the team
              </MoreLink>
            </div>
          )}

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {more
              .filter((item) => item.figure > 0)
              .map(({ figure, ...item }) => (
                <li key={item.href}>
                  <FilmTile {...item} figure={<CountUp value={figure} />} className="border border-white/20" />
                </li>
              ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}
