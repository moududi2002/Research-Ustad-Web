import { formatDate } from "./format";
import type { Course } from "./types";

/** The few facts people compare courses by. */
export function courseFacts(course: Course) {
  const start = course.startDate ? new Date(course.startDate).getTime() : NaN;
  return [
    { label: start > Date.now() ? "Starts" : "Started", value: formatDate(course.startDate) },
    { label: "Length", value: course.duration },
    { label: "Fee", value: course.fee },
    { label: "Taught in", value: course.language },
  ].filter((fact) => fact.value);
}

/** Enrolment follows the status set in the dashboard. */
export const isOpen = (course: Pick<Course, "status">) => course.status === "upcoming";
