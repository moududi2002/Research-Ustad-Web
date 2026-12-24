import ItemManager from "@/components/admin/items/ItemManager";
import { LoadError, PageTitle } from "@/components/admin/ui";
import { getAdminEvents } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Events" };

export default async function Page() {
  const { items, error } = await getAdminEvents();
  if (error) {
    return (
      <>
        <PageTitle title="Events" />
        <LoadError message={error} />
      </>
    );
  }
  return <ItemManager kind="events" items={items} />;
}
