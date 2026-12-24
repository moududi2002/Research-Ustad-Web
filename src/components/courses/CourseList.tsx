"use client";

import { EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import type { Course } from "@/lib/types";
import { useState } from "react";
import { CourseCard, LeadCourse } from "./CoursePanels";

/** The first course is set large; the caller puts courses that are still open first. */
export default function CourseList({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(courses.map((course) => course.category).filter(Boolean))];
  const [lead, ...others] = courses.filter((course) => !category || course.category === category);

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
        <div role="group" aria-label="Filter by kind" className="mb-7 flex flex-wrap gap-x-8 gap-y-1">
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
      <div key={category} className="ru-pop">
        {lead && <LeadCourse course={lead} heading="h2" />}
        {others.length > 0 && (
          <ul className={cn("mt-5 grid gap-5 md:grid-cols-2", others.length > 2 && others.length !== 4 && "xl:grid-cols-3")}>
            {others.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} heading="h2" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
