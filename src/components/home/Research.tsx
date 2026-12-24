import { Heading, Wrap } from "@/components/ui/primitives";
import { researchAreas } from "@/lib/researchAreas";
import type { Paper } from "@/lib/types";
import AreaExplorer from "./AreaExplorer";

export default function Research({ papers }: { papers: Paper[] }) {
  const areas = researchAreas.map(({ match: _match, key, topics, ...area }) => {
    const inArea = papers.filter((paper) => paper.fields.includes(key));
    return {
      ...area,
      key,
      topics: [...topics],
      total: inArea.length,
      papers: inArea.slice(0, 3).map(({ id, slug, title, venue, year }) => ({ id, slug, title, venue, year })),
    };
  });

  return (
    <section id="focus" className="ru-dark overflow-hidden bg-ru-navy py-20 text-white lg:py-28">
      <Wrap>
        <Heading light text="Choose a field to see what we study and what we have published in it.">
          Six fields, studied across disciplines.
        </Heading>
        <AreaExplorer areas={areas} />
      </Wrap>
    </section>
  );
}
