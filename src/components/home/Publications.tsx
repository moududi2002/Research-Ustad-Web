import type { Paper } from "@/lib/types";
import { MoreLink, Section } from "@/components/ui/primitives";
import PaperStacks from "@/components/ui/PaperStacks";
import PublicationList from "./PublicationList";

const top = (papers: Paper[]) => papers.slice(0, 5);

export default function Publications({ papers }: { papers: Paper[] }) {
  if (papers.length === 0) return null;
  return (
    <Section number="04" name="Publications" id="publications" tone="mist">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Recent peer-reviewed work from our members.</h2>
      <div className="ru-dark mt-10 bg-ru-navy p-6 pt-8 text-white [container-type:inline-size] sm:p-10 lg:mt-12 lg:p-14">
        <PaperStacks papers={papers.map(({ id, title, year, venue, type }) => ({ id, title, year, venue, type }))} />
      </div>
      <div className="mt-12 lg:mt-16">
        <PublicationList
          lists={{
            all: top(papers),
            journal: top(papers.filter((paper) => paper.type === "journal")),
            conference: top(papers.filter((paper) => paper.type === "conference")),
          }}
        />
      </div>
      <MoreLink href="/published" className="mt-8 text-ru-navy">
        See all {papers.length} publications
      </MoreLink>
    </Section>
  );
}
