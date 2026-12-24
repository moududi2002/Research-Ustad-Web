import PaperBrowser from "@/components/papers/PaperBrowser";
import ProjectCards from "@/components/papers/ProjectCards";
import { HeaderFigures, MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { getOngoingPapers } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Ongoing Projects",
  description: "Research that Research Ustad members are working on now.",
  alternates: { canonical: "/ongoing-projects" },
};

export default async function OngoingProjectsPage() {
  const papers = await getOngoingPapers();
  return (
    <>
      <PageHeader
        film="flask"
        aside={papers.length > 0 && <HeaderFigures items={[{ value: String(papers.length), label: papers.length === 1 ? "Study in progress" : "Studies in progress" }]} />}
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "Ongoing projects" }]}
        title="Ongoing Projects"
        lead="Studies our members are working on now. They move to Publications once a journal or conference accepts them."
      />
      <Wrap className="py-14 lg:py-20">
        {/* A short list reads best as cards; a long one needs search and filters */}
        {papers.length > 0 && papers.length <= 12 ? (
          <ProjectCards papers={papers} />
        ) : (
          <PaperBrowser papers={papers} empty="No ongoing projects to show right now." />
        )}
        <MoreLink href="/published" className="mt-10 text-ru-navy">
          See published work
        </MoreLink>
      </Wrap>
    </>
  );
}
