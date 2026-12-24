/** Dates in the dashboard's fields are Bangladesh time, whatever the computer is set to. */
const OFFSET = 6 * 3_600_000;

/** "2027-01-16" or, with the time, "2027-01-16T20:00": what a date field takes. */
export const toField = (value: unknown, withTime = false): string => {
  const time = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isNaN(time) ? "" : new Date(time + OFFSET).toISOString().slice(0, withTime ? 16 : 10);
};

/** Back to a moment in time. A day without a time begins at midnight, or ends just before the next one. */
export const fromField = (value: unknown, end = false): string | null => {
  const text = String(value ?? "");
  const full = /^\d{4}-\d{2}-\d{2}$/.test(text) ? `${text}T${end ? "23:59:59" : "00:00:00"}` : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(text) ? `${text}:00` : "";
  const time = full ? Date.parse(`${full}+06:00`) : NaN;
  return Number.isNaN(time) ? null : new Date(time).toISOString();
};
