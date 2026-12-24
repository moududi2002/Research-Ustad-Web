import CourseList from "@/components/courses/CourseList";
import Programmes from "@/components/courses/Programmes";
import FilmBand from "@/components/ui/FilmBand";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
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
        <h2 className="ru-h2 mt-20 text-ru-navy lg:mt-28">In preparation</h2>
        <div className="mt-9">
          <Programmes />
        </div>
        <div className="mt-20 lg:mt-28">
          <FilmBand film="compass" title="Looking for one-to-one help?">
            <p className="ru-lead mt-5 max-w-[32rem]">
              Our mentors also work with students one at a time, on a thesis, a paper, a project or a first research question.
            </p>
            <ButtonLink href="/services" className="mt-8 self-start">
              See our services
            </ButtonLink>
          </FilmBand>
        </div>
      </Wrap>
    </>
  );
}
