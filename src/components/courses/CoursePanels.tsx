import Poster from "@/components/ui/Poster";
import { ButtonLink } from "@/components/ui/primitives";
import { courseFacts, isOpen } from "@/lib/courses";
import { oneLine } from "@/lib/format";
import type { Course } from "@/lib/types";
import Link from "next/link";

/** One course, large: poster on the left, the facts people decide by on the right. */
export function LeadCourse({ course, heading: Title = "h3" }: { course: Course; heading?: "h2" | "h3" }) {
  return (
    <article className="group grid border-t-[3px] border-ru-gold bg-ru-mist lg:grid-cols-12">
      <Link href={`/course/${course.slug}`} className="block lg:col-span-7" tabIndex={-1} aria-hidden>
        <Poster
          src={course.image}
          alt=""
          sizes="(max-width: 1024px) 92vw, 760px"
          className="aspect-[3/2] bg-[#dbe6f3] lg:aspect-auto lg:h-full lg:min-h-[30rem] [&_img]:p-4 sm:[&_img]:p-8"
        />
      </Link>
      <div className="p-7 sm:p-10 lg:col-span-5 lg:self-center lg:p-12">
        <p className={isOpen(course) ? "mb-3 font-semibold text-ru-gold-ink" : "mb-3 font-semibold text-ru-muted"}>
          {isOpen(course) ? "Enrolment open" : "Enrolment closed"}
        </p>
        <Title className="font-ru-display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-tight tracking-[-0.02em] text-ru-navy">
          <Link href={`/course/${course.slug}`} className="ru-hoverline">
            {course.title}
          </Link>
        </Title>
        <p className="mt-4 text-ru-muted line-clamp-4">{oneLine(course.description)}</p>
        <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ru-line pt-5">
          {courseFacts(course).map((fact) => (
            <div key={fact.label}>
              <dt className="text-[0.875rem] text-ru-muted">{fact.label}</dt>
              <dd className="font-semibold text-ru-navy">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href={`/course/${course.slug}`} className="mt-8">
          See course details
        </ButtonLink>
      </div>
    </article>
  );
}

/** A course beside others: poster on top, facts beneath. */
export function CourseCard({ course, heading: Title = "h3" }: { course: Course; heading?: "h2" | "h3" }) {
  return (
    <article className="group flex h-full flex-col bg-ru-mist">
      <Link href={`/course/${course.slug}`} tabIndex={-1} aria-hidden className="block">
        <Poster
          src={course.image}
          alt=""
          sizes="(max-width: 1024px) 92vw, 620px"
          className="aspect-[16/10] bg-[#dbe6f3] [&_img]:p-4 sm:[&_img]:p-6"
        />
      </Link>
      <div className="flex grow flex-col p-6 sm:p-8">
        <p className={isOpen(course) ? "text-[0.9375rem] font-semibold text-ru-gold-ink" : "text-[0.9375rem] font-semibold text-ru-muted"}>
          {isOpen(course) ? "Enrolment open" : "Enrolment closed"}
        </p>
        <Title className="mt-2 font-ru-display text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] leading-snug tracking-[-0.015em] text-ru-navy">
          <Link href={`/course/${course.slug}`} className="ru-hoverline">
            {course.title}
          </Link>
        </Title>
        <dl className="mt-auto flex flex-wrap gap-x-9 gap-y-3 pt-6">
          {courseFacts(course).map((fact) => (
            <div key={fact.label}>
              <dt className="text-[0.875rem] text-ru-muted">{fact.label}</dt>
              <dd className="font-semibold text-ru-navy">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
