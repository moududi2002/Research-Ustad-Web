import { formatDate } from "./format";
import type { Course } from "./types";

/** The few facts people compare courses by. */
export function courseFacts(course: Course) {
  const start = course.startDate ? new Date(course.startDate).getTime() : NaN;
  return [
    { label: "Batch", value: course.batch.replace(/^batch-?/i, "") },
    { label: start > Date.now() ? "Starts" : "Started", value: formatDate(course.startDate) },
    { label: "Enrol by", value: course.open ? formatDate(course.deadline) : "" },
    { label: "Length", value: course.duration },
    { label: "Fee", value: course.fee },
    { label: "Students", value: course.students > 0 ? course.students.toLocaleString("en-US") : "" },
    { label: "Taught in", value: course.language },
  ].filter((fact) => fact.value);
}

/** Courses that can still be joined come first; otherwise the order of the dashboard is kept. */
export const openFirst = (courses: Course[]) => [...courses].sort((a, b) => Number(b.open) - Number(a.open));
