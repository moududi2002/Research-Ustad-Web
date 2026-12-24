import NoticeGallery from "@/components/notices/NoticeGallery";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getAchievements } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Achievements",
  description: "Awards, rankings, fellowships and journal acceptances earned by Research Ustad members.",
  alternates: { canonical: "/achievements" },
};

export default async function AchievementsPage() {
  return (
    <>
      <PageHeader
        film="trophy"
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "Achievements" }]}
        title="Achievements"
        lead="Awards, rankings, fellowships and journal acceptances earned by the people at Research Ustad."
      />
      <Wrap className="py-14 lg:py-20">
        <NoticeGallery items={await getAchievements()} empty="No achievements to show yet." />
      </Wrap>
    </>
  );
}
