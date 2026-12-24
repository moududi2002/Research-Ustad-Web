"use client";

import Poster from "@/components/ui/Poster";
import { EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { courseFacts, isOpen } from "@/lib/courses";
import type { Course } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

export default function CourseList({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];
  const shown = courses.filter((course) => !category || course.category === category);

  if (courses.length === 0) {
    return (
      <EmptyNote title="No courses are listed right now.">
        New courses and workshops appear here as soon as they are announced.
      </EmptyNote>
    );
  }

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by kind" className="mb-4 flex flex-wrap gap-x-8 gap-y-1">
          {["", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors first-letter:uppercase",
                category === name ? "border-ru-gold text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {name || "All"}
            </button>
          ))}
        </div>
      )}
      <ul className="border-t-2 border-ru-navy">
        {shown.map((course) => (
          <li key={course.id} className="group grid gap-x-12 gap-y-7 border-b border-ru-line py-10 lg:grid-cols-12 lg:py-12">
            <Link href={`/course/${course.id}`} tabIndex={-1} aria-hidden className="lg:col-span-5">
              <Poster src={course.image} alt="" sizes="(max-width: 1024px) 92vw, 520px" className="aspect-[3/2]" />
            </Link>
            <div className="lg:col-span-7 lg:self-center">
              <p className={cn("font-semibold", isOpen(course) ? "text-ru-gold-ink" : "text-ru-muted")}>
                {isOpen(course) ? "Enrolment open" : "Enrolment closed"}
              </p>
              <h2 className="mt-2 font-ru-display text-[clamp(1.45rem,1.2rem+1vw,2rem)] leading-tight tracking-[-0.02em] text-ru-navy">
                <Link href={`/course/${course.id}`} className="ru-hoverline">
                  {course.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-[42rem] text-ru-muted line-clamp-3">{course.description}</p>
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
                {courseFacts(course).map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.875rem] text-ru-muted">{fact.label}</dt>
                    <dd className="font-semibold text-ru-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
