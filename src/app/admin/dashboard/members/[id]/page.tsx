import BackLink from "@/components/admin/BackLink";
import MemberActions from "@/components/admin/members/MemberActions";
import { MemberForm } from "@/components/admin/members/MemberForm";
import { PageTitle } from "@/components/admin/ui";
import ViewLink from "@/components/admin/ViewLink";
import { session } from "@/lib/admin/api";
import { getAdminMembers, getMemberForEdit } from "@/lib/admin/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Edit member" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [found, { items }, { id: me }] = await Promise.all([getMemberForEdit(id), getAdminMembers(), session()]);
  if (!found) notFound();
  const { member, input } = found;
  return (
    <>
      <BackLink href="/admin/dashboard/members">Team members</BackLink>
      <PageTitle title={member.name} text={member.email}>
        <ViewLink href={`/team-members/${id}`}>View public profile</ViewLink>
      </PageTitle>
      <MemberForm id={id} initial={input} designations={[...new Set(items.map((item) => item.designation))]} />
      <div className="mt-10">
        <MemberActions id={id} name={member.name} role={member.role} own={me === id} />
      </div>
    </>
  );
}
