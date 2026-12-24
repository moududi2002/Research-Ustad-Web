import PaperRow from "@/components/papers/PaperRow";
import NoticeGallery from "@/components/notices/NoticeGallery";
import { HeaderFigures, Heading, PageHeader, Wrap } from "@/components/ui/primitives";
import { getConferences, getPublishedPapers } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "International Conferences",
  description: "International conferences where Research Ustad members have presented their work.",
  alternates: { canonical: "/international-conferences" },
};

export default async function ConferencesPage() {
  const [items, papers] = await Promise.all([getConferences(), getPublishedPapers()]);
  const conferencePapers = papers.filter((paper) => paper.type === "conference");
  return (
    <>
      <PageHeader
        film="globe"
        aside={
          conferencePapers.length > 0 && (
            <HeaderFigures items={[{ value: String(conferencePapers.length), label: "Papers in conference proceedings" }]} />
          )
        }
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "International conferences" }]}
        title="International Conferences"
        lead="Where our members have presented their research and met the people working on the same questions."
      />
      <Wrap className="py-14 lg:py-20">
        <NoticeGallery items={items} layout={items.length > 4 ? "grid" : "rows"} empty="No conferences to show yet." />
      </Wrap>

      {conferencePapers.length > 0 && (
        <section className="bg-ru-mist py-20 lg:py-28">
          <Wrap>
            <Heading
              text="The newest papers our members have published in conference proceedings."
              link={{ name: `All ${conferencePapers.length} conference papers`, href: "/published?type=conference" }}
            >
              Published in proceedings.
            </Heading>
            <ol className="mt-10 border-t-2 border-ru-navy">
              {conferencePapers.slice(0, 6).map((paper) => (
                <PaperRow key={paper.id} paper={paper} />
              ))}
            </ol>
          </Wrap>
        </section>
      )}
    </>
  );
}
