import Categories from "@/components/admin/Categories";
import ItemManager from "@/components/admin/items/ItemManager";
import { LoadError, PageTitle } from "@/components/admin/ui";
import { getAdminCourses, getCategories } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Courses and workshops" };

export default async function Page() {
  const [courses, categories] = await Promise.all([getAdminCourses(), getCategories()]);
  if (courses.error) {
    return (
      <>
        <PageTitle title="Courses and workshops" />
        <LoadError message={courses.error} />
      </>
    );
  }
  return (
    <ItemManager kind="courses" items={courses.items}>
      {!categories.error && <Categories kind="courses" items={categories.items} />}
    </ItemManager>
  );
}
