import type { Paper } from "@/lib/types";
import Link from "next/link";
import { MoreLink, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import AreaExplorer from "./AreaExplorer";
import { researchAreas } from "@/lib/researchAreas";

export default function Research({ papers, ongoing }: { papers: Paper[]; ongoing: Paper[] }) {
  const areas = researchAreas.map(({ match: _match, key, ...area }) => ({
    ...area,
    papers: papers
      .filter((paper) => paper.fields.includes(key))
      .slice(0, 3)
      .map(({ id, title, venue, year }) => ({ id, title, venue, year })),
  }));

  return (
    <Section number="02" name="Research" id="focus" tone="mist">
      <h2 className="ru-h2 max-w-[22ch] text-ru-navy">Six fields, studied across disciplines.</h2>
      <div className="mt-10 lg:mt-14">
        <AreaExplorer areas={areas} />
      </div>

      {ongoing.length > 0 && (
        <Reveal className="mt-20 grid gap-x-14 gap-y-6 lg:mt-28 lg:grid-cols-10">
          <div className="lg:col-span-3">
            <h3 className="ru-h3 text-ru-navy">In progress now</h3>
            <p className="mt-3 text-ru-muted">
              Studies our members are working on, before they reach a journal.
            </p>
            <MoreLink href="/ongoing-projects" className="mt-3 text-ru-navy">
              All ongoing projects
            </MoreLink>
          </div>
          <ul className="border-t-2 border-ru-navy lg:col-span-7">
            {ongoing.slice(0, 4).map((paper) => (
              <li key={paper.id} className="border-b border-ru-line">
                <Link href={`/paper/${paper.id}`} className="group block py-5">
                  <span className="ru-hoverline text-[1.125rem] leading-snug text-ru-navy">{paper.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
