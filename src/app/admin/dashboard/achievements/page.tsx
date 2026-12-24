import NoticeManager from "@/components/admin/notices/NoticeManager";
import { LoadError, PageTitle } from "@/components/admin/ui";
import { getAdminNotices } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Achievements" };

export default async function Page() {
  const { items, error } = await getAdminNotices("achievements");
  if (error) {
    return (
      <>
        <PageTitle title="Achievements" />
        <LoadError message={error} />
      </>
    );
  }
  return <NoticeManager kind="achievements" items={items} />;
}
