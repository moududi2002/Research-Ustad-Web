import { LeadCourse } from "@/components/courses/CoursePanels";
import Programmes from "@/components/courses/Programmes";
import { Heading, Wrap } from "@/components/ui/primitives";
import Poster from "@/components/ui/Poster";
import Reveal from "@/components/ui/Reveal";
import { courseFacts, isOpen } from "@/lib/courses";
import type { Course } from "@/lib/types";
import Link from "next/link";

export default function Academy({ courses }: { courses: Course[] }) {
  // Courses that can still be joined come first.
  const [lead, ...others] = [...courses].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a))).slice(0, 3);
  return (
    <section id="services" className="py-20 lg:py-28">
      <Wrap>
        <Heading link={{ name: "All courses and workshops", href: "/course" }}>
          Courses and workshops for people starting out in research.
        </Heading>

        {lead && (
          <Reveal className="mt-10 lg:mt-14">
            <LeadCourse course={lead} />
          </Reveal>
        )}

        {others.length > 0 && (
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {others.map((course) => (
              <article key={course.id} className="group grid bg-ru-mist sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)]">
                <Link href={`/course/${course.slug}`} tabIndex={-1} aria-hidden>
                  <Poster
                    src={course.image}
                    alt=""
                    sizes="(max-width: 640px) 92vw, 210px"
                    className="aspect-[16/10] bg-[#dbe6f3] sm:aspect-auto sm:h-full sm:min-h-[12rem]"
                  />
                </Link>
                <div className="p-6 sm:p-7">
                  <h3 className="ru-h3 text-ru-navy">
                    <Link href={`/course/${course.slug}`} className="ru-hoverline">
                      {course.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[0.9375rem] text-ru-muted">
                    {courseFacts(course)
                      .filter((fact) => fact.label !== "Taught in")
                      .map((fact) => (
                        <span key={fact.label} className="block">
                          {fact.label}: <span className="text-ru-ink">{fact.value}</span>
                        </span>
                      ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        <h3 className="ru-title mt-20 text-ru-navy lg:mt-24">In preparation</h3>
        <div className="mt-7">
          <Programmes />
        </div>
      </Wrap>
    </section>
  );
}
