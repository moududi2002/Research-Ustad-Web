import PaperBrowser from "@/components/papers/PaperBrowser";
import { MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { getOngoingPapers } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Ongoing Projects",
  description: "Research that Research Ustad members are working on now.",
  alternates: { canonical: "/ongoing-projects" },
};

export default async function OngoingProjectsPage() {
  return (
    <>
      <PageHeader
        film="flask"
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "Ongoing projects" }]}
        title="Ongoing Projects"
        lead="Studies our members are working on now. They move to Publications once a journal or conference accepts them."
      />
      <Wrap className="py-14 lg:py-20">
        <PaperBrowser papers={await getOngoingPapers()} empty="No ongoing projects to show right now." />
        <MoreLink href="/published" className="mt-10 text-ru-navy">
          See published work
        </MoreLink>
      </Wrap>
    </>
  );
}
