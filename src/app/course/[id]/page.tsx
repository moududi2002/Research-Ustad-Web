import Portrait from "@/components/ui/Portrait";
import Poster from "@/components/ui/Poster";
import { Breadcrumbs, buttonClass, FactList, Wrap } from "@/components/ui/primitives";
import { courseFacts, isOpen } from "@/lib/courses";
import { getCourse } from "@/lib/data";
import { plural } from "@/lib/format";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) return { title: "Course not found" };
  return {
    title: course.title,
    description: course.description.replace(/\s+/g, " ").slice(0, 180),
    alternates: { canonical: `/course/${id}` },
    openGraph: course.image ? { title: course.title, images: [course.image] } : undefined,
  };
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) notFound();

  const open = isOpen(course);
  const seatsLeft = course.capacity - course.enrolled;
  const [intro, ...more] = course.description.split(/\n+/).filter(Boolean);

  return (
    <article>
      <header className="border-b border-ru-line bg-ru-mist">
        <Wrap className="pb-12 pt-8 lg:pb-16 lg:pt-10">
          <Breadcrumbs items={[{ name: "Academy", href: "/course" }, { name: course.title }]} />
          <p className={`mt-12 font-semibold lg:mt-16 ${open ? "text-ru-rose-ink" : "text-ru-muted"}`}>
            {open ? "Enrolment open" : "Enrolment closed"}
          </p>
          <h1 className="ru-title mt-3 max-w-[32ch] text-ru-navy">{course.title}</h1>
          {intro && <p className="ru-lead mt-6 max-w-[46rem]">{intro}</p>}
        </Wrap>
      </header>

      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:order-2 lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div className="lg:sticky lg:top-28">
            <Poster src={course.image} alt={`Poster for ${course.title}`} sizes="(max-width: 1024px) 92vw, 440px" className="aspect-[3/2]" />
            <p className="mt-6 font-ru-display text-[2rem] leading-none tracking-[-0.03em] text-ru-navy">{course.fee}</p>
            {open && course.enrollLink ? (
              <a href={course.enrollLink} target="_blank" rel="noopener noreferrer" className={buttonClass("navy", "group mt-5 w-full")}>
                Enrol now
                <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <p className="mt-4 text-ru-muted">
                {open ? "Enrolment opens soon. Contact us to be told when it does." : "This course is no longer taking new participants."}
              </p>
            )}
            {open && course.capacity > 0 && seatsLeft > 0 && (
              <p className="mt-3 text-[0.9375rem] text-ru-muted">
                {plural(seatsLeft, "seat")} left of {course.capacity}
              </p>
            )}
            <FactList
              className="mt-7"
              items={[
                ...courseFacts(course).filter((fact) => fact.label !== "Fee"),
                { label: "Level", value: course.level },
                { label: "Location", value: [course.location, course.offlineLocation].filter(Boolean).join(", ") },
                { label: "Certificate", value: course.certificate && "Yes, on completion" },
                { label: "Access", value: course.lifetimeAccess && "Lifetime access to materials" },
              ]}
            />
          </div>
        </aside>

        <div className="min-w-0 space-y-14 lg:order-1 lg:col-span-7">
          {more.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">About this course</h2>
              <div className="mt-6 max-w-[46rem] space-y-4">
                {more.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </section>
          )}
          {course.outcomes.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">What you will learn</h2>
              <ul className="mt-6 border-t-2 border-ru-navy">
                {course.outcomes.map((item) => (
                  <li key={item} className="border-b border-ru-line py-4">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {course.curriculum && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Curriculum</h2>
              <div className="ru-prose mt-6 max-w-[46rem]" dangerouslySetInnerHTML={{ __html: course.curriculum }} />
            </section>
          )}
          {course.requirements.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Before you join</h2>
              <ul className="mt-6 border-t-2 border-ru-navy">
                {course.requirements.map((item) => (
                  <li key={item} className="border-b border-ru-line py-4">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {course.instructors.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">{course.instructors.length > 1 ? "Instructors" : "Instructor"}</h2>
              <ul className="mt-6 grid gap-8 sm:grid-cols-2">
                {course.instructors.map((person) => (
                  <li key={person.name} className="flex items-center gap-5">
                    <Portrait src={person.photo} name={person.name} sizes="96px" className="aspect-square w-24 shrink-0" />
                    <div>
                      <p className="font-semibold leading-snug text-ru-navy">{person.name}</p>
                      <p className="mt-1 text-[0.9375rem] leading-snug text-ru-muted">{person.specialization}</p>
                      {/\d/.test(person.experience) && (
                        <p className="text-[0.9375rem] text-ru-muted">
                          {/^\d+$/.test(person.experience) ? `${person.experience} years` : person.experience} of experience
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Wrap>
    </article>
  );
}
