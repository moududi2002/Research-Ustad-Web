import Directory from "@/components/people/Directory";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getMembers } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Our People",
  description: "The team leads, advisors, mentors, research associates and junior researchers of Research Ustad.",
  alternates: { canonical: "/team-members" },
};

export default async function TeamPage() {
  return (
    <>
      <PageHeader
        film="people"
        crumbs={[{ name: "People" }]}
        title="Our People"
        lead="Academic leaders, advisors, mentors and emerging researchers, working from institutions in Bangladesh and abroad."
      />
      <Wrap className="py-14 lg:py-20">
        <Directory members={await getMembers()} />
      </Wrap>
    </>
  );
}
