import NoticeGallery from "@/components/notices/NoticeGallery";
import { HeaderFigures, PageHeader, Wrap } from "@/components/ui/primitives";
import { getAchievements } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Achievements",
  description: "Awards, rankings, fellowships and journal acceptances earned by Research Ustad members.",
  alternates: { canonical: "/achievements" },
};

export default async function AchievementsPage() {
  const items = await getAchievements();
  return (
    <>
      <PageHeader
        film="trophy"
        aside={items.length > 1 && <HeaderFigures items={[{ value: String(items.length), label: "Milestones so far" }]} />}
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "Achievements" }]}
        title="Achievements"
        lead="Awards, rankings, fellowships and journal acceptances earned by the people at Research Ustad."
      />
      <Wrap className="py-14 lg:py-20">
        <NoticeGallery items={items} empty="No achievements to show yet." />
      </Wrap>
    </>
  );
}
