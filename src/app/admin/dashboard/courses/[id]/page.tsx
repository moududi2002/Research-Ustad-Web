import BackLink from "@/components/admin/BackLink";
import { CourseForm } from "@/components/admin/courses/CourseForm";
import Curriculum from "@/components/admin/courses/Curriculum";
import DeleteItem from "@/components/admin/items/DeleteItem";
import ViewLink from "@/components/admin/ViewLink";
import { PageTitle } from "@/components/admin/ui";
import { getCourseForEdit, getCourseLists } from "@/lib/admin/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Edit course" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [found, lists] = await Promise.all([getCourseForEdit(id), getCourseLists(id)]);
  if (!found) notFound();
  const { input, curriculum } = found;
  return (
    <>
      <BackLink href="/admin/dashboard/courses">Courses and workshops</BackLink>
      <PageTitle title={input.title || "No title"}>
        <ViewLink href={`/course/${id}`}>View course page</ViewLink>
      </PageTitle>
      <CourseForm id={id} initial={input} {...lists} />
      {curriculum && <Curriculum id={id} text={curriculum} />}
      <DeleteItem kind="courses" id={id} title={input.title} />
    </>
  );
}
