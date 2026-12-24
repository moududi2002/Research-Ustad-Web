import NoticeGallery from "@/components/notices/NoticeGallery";
import { MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { getConferences } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "International Conferences",
  description: "International conferences where Research Ustad members have presented their work.",
  alternates: { canonical: "/international-conferences" },
};

export default async function ConferencesPage() {
  return (
    <>
      <PageHeader
        film="globe"
        crumbs={[{ name: "Research", href: "/allpapers" }, { name: "International conferences" }]}
        title="International Conferences"
        lead="Where our members have presented their research and met the people working on the same questions."
      />
      <Wrap className="py-14 lg:py-20">
        <NoticeGallery items={await getConferences()} empty="No conferences to show yet." />
        <MoreLink href="/published?type=conference" className="mt-14 text-ru-navy">
          Browse all conference papers
        </MoreLink>
      </Wrap>
    </>
  );
}
