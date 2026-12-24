import MemberManager from "@/components/admin/members/MemberManager";
import { LoadError, PageTitle } from "@/components/admin/ui";
import { getAdminMembers } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Team members" };

export default async function Page() {
  const { items, error } = await getAdminMembers();
  if (error) {
    return (
      <>
        <PageTitle title="Team members" />
        <LoadError message={error} />
      </>
    );
  }
  return <MemberManager members={items} />;
}
