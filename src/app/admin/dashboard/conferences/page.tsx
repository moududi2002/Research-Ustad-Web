import NoticeManager from "@/components/admin/notices/NoticeManager";
import { LoadError, PageTitle } from "@/components/admin/ui";
import { getAdminNotices } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conferences" };

export default async function Page() {
  const { items, error } = await getAdminNotices("conferences");
  if (error) {
    return (
      <>
        <PageTitle title="Conferences" />
        <LoadError message={error} />
      </>
    );
  }
  return <NoticeManager kind="conferences" items={items} />;
}
