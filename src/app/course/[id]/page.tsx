import { CourseCard } from "@/components/courses/CoursePanels";
import CheckList from "@/components/ui/CheckList";
import JsonLd from "@/components/ui/JsonLd";
import Portrait from "@/components/ui/Portrait";
import Poster from "@/components/ui/Poster";
import { buttonClass, FactList, Heading, PageHeader, Wrap } from "@/components/ui/primitives";
import { courseFacts, openFirst } from "@/lib/courses";
import { getCourse, getCourses } from "@/lib/data";
import { formatDate, plural, summary } from "@/lib/format";
import { absolute, isOnline, languages, offer, organization, shareImage, shareMeta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

// Each page is built on its first visit and refreshed at most once a minute
export const revalidate = 60;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) return { title: "Course not found" };
  return shareMeta({
    title: course.title,
    description: summary(course.description) || `${course.title}: fee, dates and enrolment for this course from Research Ustad.`,
    path: `/course/${course.slug}`,
    image: shareImage("course", course.slug),
  });
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) notFound();
  // Addresses with the id lead to the one with the title
  if (course.slug !== id) permanentRedirect(`/course/${course.slug}`);

  const { open } = course;
  const teachers = course.instructors.filter((person) => person.name !== "Research Ustad");
  const others = openFirst((await getCourses()).filter((other) => other.id !== course.id)).slice(0, 2);
  const seatsLeft = course.capacity - course.students;
  const [intro, ...more] = course.description.split(/\n+/).filter(Boolean);

  return (
    <article>
      <JsonLd
        data={{
          "@type": "Course",
          name: course.title,
          description: summary(course.description, 300) || course.title,
          url: absolute(`/course/${course.slug}`),
          image: course.image ?? absolute(shareImage("course", course.slug)),
          inLanguage: languages(course.language),
          provider: organization,
          offers: offer(course.fee, course.enrollLink ?? absolute(`/course/${course.slug}`), open),
          teaches: course.outcomes.length ? course.outcomes : undefined,
          coursePrerequisites: course.requirements.length ? course.requirements : undefined,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: course.location ? (isOnline(course.location) ? "Online" : "Onsite") : undefined,
            startDate: course.startDate,
            location: course.location && !isOnline(course.location) ? { "@type": "Place", name: course.location } : undefined,
            instructor: teachers.length
              ? teachers.map((person) => ({ "@type": "Person", name: person.name, url: person.slug ? absolute(`/team-members/${person.slug}`) : undefined }))
              : undefined,
          },
        }}
      />
      <PageHeader
        film="book"
        size="title"
        crumbs={[{ name: "Academy", href: "/course" }, { name: course.title }]}
        kicker={course.enrolment}
        title={course.title}
        lead={intro}
      />

      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:order-2 lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div className="border-t-[3px] border-ru-gold bg-ru-mist p-5 sm:p-7 lg:sticky lg:top-28">
            <Poster src={course.image} instead="book" alt={`Poster for ${course.title}`} sizes="(max-width: 1024px) 92vw, 440px" className="-mx-5 -mt-5 aspect-[3/2] bg-[#dbe6f3] sm:-mx-7 sm:-mt-7" />
            {course.fee && (
              <p className="mt-7 flex flex-wrap items-baseline gap-x-3.5 font-ru-display text-[2rem] leading-none tracking-[-0.03em] text-ru-navy">
                {course.fee}
                {course.regularFee && (
                  <s className="text-[1.125rem] text-ru-muted">
                    <span className="sr-only">instead of </span>
                    {course.regularFee}
                  </s>
                )}
              </p>
            )}
            {open && course.lowerFeeUntil && (
              <p className="mt-2.5 text-[0.9375rem] text-ru-muted">This fee applies until {formatDate(course.lowerFeeUntil)}.</p>
            )}
            {open && course.enrollLink ? (
              <a href={course.enrollLink} target="_blank" rel="noopener noreferrer" className={buttonClass("navy", "group mt-5 w-full")}>
                Enrol now
                <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <p className="mt-4 text-ru-muted">
                {open
                  ? "Contact us to join this course."
                  : / opens /.test(course.enrolment)
                    ? `${course.enrolment}. Contact us to be told when it does.`
                    : "This course is no longer taking new participants."}
              </p>
            )}
            {open && course.capacity > 0 && seatsLeft > 0 && (
              <p className="mt-3 text-[0.9375rem] text-ru-muted">
                {plural(seatsLeft, "seat")} left of {course.capacity}
              </p>
            )}
            {course.detailsLink && (
              <a
                href={course.detailsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-ru-gold-ink"
              >
                <span className="ru-link">Full details on the workshop site</span>
                <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            <FactList
              className="mt-5"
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
              <CheckList items={course.outcomes} className="mt-7 sm:grid-cols-2" />
            </section>
          )}
          {course.curriculum && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Curriculum</h2>
              <div className="ru-prose mt-7 border-l-[3px] border-ru-line pl-6 sm:pl-9" dangerouslySetInnerHTML={{ __html: course.curriculum }} />
            </section>
          )}
          {course.requirements.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Before you join</h2>
              <CheckList items={course.requirements} className="mt-7 sm:grid-cols-2" />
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
                      <p className="font-semibold leading-snug text-ru-navy">
                        {person.slug ? (
                          <Link href={`/team-members/${person.slug}`} className="ru-link">
                            {person.name}
                          </Link>
                        ) : (
                          person.name
                        )}
                      </p>
                      <p className="mt-1 text-[0.9375rem] leading-snug text-ru-muted">{person.about}</p>
                      {person.experience && <p className="text-[0.9375rem] text-ru-muted">{person.experience} of experience</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Wrap>

      {others.length > 0 && (
        <section className="bg-ru-mist py-16 lg:py-24">
          <Wrap>
            <Heading link={{ name: "All courses and workshops", href: "/course" }}>Other courses and workshops</Heading>
            <ul className="mt-9 grid gap-5 md:grid-cols-2">
              {others.map((other) => (
                <li key={other.id} className="[&>article]:bg-white">
                  <CourseCard course={other} />
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}
    </article>
  );
}
