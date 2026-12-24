import type { Paper } from "@/lib/types";
import { MoreLink, Section } from "@/components/ui/primitives";
import PublicationList from "./PublicationList";

const top = (papers: Paper[]) => papers.slice(0, 5);

export default function Publications({ papers }: { papers: Paper[] }) {
  if (papers.length === 0) return null;
  return (
    <Section number="04" name="Publications" id="publications" tone="mist">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Recent peer-reviewed work from our members.</h2>
      <div className="mt-10 lg:mt-12">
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
