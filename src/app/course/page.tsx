import CourseList from "@/components/courses/CourseList";
import { MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { isOpen } from "@/lib/courses";
import { getCourses } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Courses and Workshops",
  description: "Research training from Research Ustad: courses and workshops on research methods, academic writing and publishing.",
  alternates: { canonical: "/course" },
};

export default async function CoursesPage() {
  const courses = [...(await getCourses())].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)));
  return (
    <>
      <PageHeader
        film="book"
        crumbs={[{ name: "Academy" }, { name: "Courses and workshops" }]}
        title="Research Academy"
        lead="Live courses and workshops on research methods, academic writing and publishing, taught by people who do this work."
      />
      <Wrap className="py-14 lg:py-20">
        <CourseList courses={courses} />
        <MoreLink href="/services" className="mt-10 text-ru-navy">
          Looking for one-to-one help? See our services
        </MoreLink>
      </Wrap>
    </>
  );
}
