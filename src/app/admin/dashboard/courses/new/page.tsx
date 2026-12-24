import BackLink from "@/components/admin/BackLink";
import { NewCourse } from "@/components/admin/courses/CourseForm";
import { PageTitle } from "@/components/admin/ui";
import { getCourseLists } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Add course" };

export default async function Page() {
  const lists = await getCourseLists();
  return (
    <>
      <BackLink href="/admin/dashboard/courses">Courses and workshops</BackLink>
      <PageTitle title="Add a course or workshop" />
      <NewCourse {...lists} />
    </>
  );
}
