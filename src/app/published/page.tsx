import PaperBrowser from "@/components/papers/PaperBrowser";
import { HeaderFigures, PageHeader, Wrap } from "@/components/ui/primitives";
import { getPublishedPapers } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Publications",
  description: "Journal articles, conference papers and book chapters published by Research Ustad members.",
  alternates: { canonical: "/published" },
};

export default async function PublishedPage() {
  const papers = await getPublishedPapers();
  const count = (type: string) => papers.filter((paper) => paper.type === type).length;
  const figures = [
    { value: String(count("journal")), label: "Journal articles" },
    { value: String(count("conference")), label: "Conference papers" },
    { value: String(count("book chapter")), label: count("book chapter") === 1 ? "Book chapter" : "Book chapters" },
  ].filter((item) => item.value !== "0");
  return (
    <>
      <PageHeader
        film="stacks"
        crumbs={[{ name: "Publications" }]}
        title="Publications"
        lead="Peer-reviewed work by our members, newest first. Every entry links to its full record and, where there is one, its DOI."
        aside={figures.length > 0 && <HeaderFigures items={figures} />}
      />
      <Wrap className="py-14 lg:py-20">
        <PaperBrowser papers={papers} empty="No publications to show yet." />
      </Wrap>
    </>
  );
}
