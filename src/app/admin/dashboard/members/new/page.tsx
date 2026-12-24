import BackLink from "@/components/admin/BackLink";
import { NewMember } from "@/components/admin/members/MemberForm";
import { PageTitle } from "@/components/admin/ui";
import { getAdminMembers } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Add member" };

export default async function Page() {
  const { items } = await getAdminMembers();
  return (
    <>
      <BackLink href="/admin/dashboard/members">Team members</BackLink>
      <PageTitle title="Add a member" />
      <NewMember designations={[...new Set(items.map((member) => member.designation))]} />
    </>
  );
}
