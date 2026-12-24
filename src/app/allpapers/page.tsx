import PaperBrowser from "@/components/papers/PaperBrowser";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getAllPapers } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const revalidate = 60;
export const metadata = pageMeta("/allpapers");

export default async function AllPapersPage() {
  return (
    <>
      <PageHeader
        film="stacks"
        crumbs={[{ name: "Research" }, { name: "All papers" }]}
        title="Research Papers"
        lead="Published papers and work in progress, together. Search by title, author or venue, or narrow the list by field and year."
      />
      <Wrap className="py-14 lg:py-20">
        <PaperBrowser papers={await getAllPapers()} showStatus empty="No papers to show yet." />
      </Wrap>
    </>
  );
}
