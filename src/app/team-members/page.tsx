import Directory from "@/components/people/Directory";
import JsonLd from "@/components/ui/JsonLd";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getMembers } from "@/lib/data";
import { itemList, pageMeta } from "@/lib/seo";

export const revalidate = 60;
export const metadata = pageMeta("/team-members");

export default async function TeamPage() {
  const members = await getMembers();
  return (
    <>
      <JsonLd data={itemList(members.map((member) => ({ name: member.name, path: `/team-members/${member.slug}` })))} />
      <PageHeader
        film="people"
        crumbs={[{ name: "People" }]}
        title="Our People"
        lead="Academic leaders, advisors, mentors and emerging researchers, working from institutions in Bangladesh and abroad."
      />
      <Wrap className="py-14 lg:py-20">
        <Directory members={members} />
      </Wrap>
    </>
  );
}
