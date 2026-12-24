import type { EventItem, EventStatus, PaperType } from "./types";

/**
 * Some records were typed in "mathematical bold" characters copied from
 * social media. NFKC turns them back into ordinary letters, which the
 * site's fonts, search engines and screen readers can handle.
 */
export const clean = (value: unknown): string =>
  typeof value === "string" ? value.normalize("NFKC").replace(/\s+/g, " ").trim() : "";

/** Like `clean`, but keeps the author's paragraph breaks. */
export const cleanLines = (value: unknown): string =>
  typeof value === "string"
    ? value
        .normalize("NFKC")
        .replace(/\r/g, "")
        .replace(/[^\S\n]+/g, " ")
        .replace(/ ?\n ?/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim()
    : "";

/* Dates are shown in Dhaka time on the server and in the browser alike. */
export const formatDate = (value?: string, month: "long" | "short" = "long"): string => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "Asia/Dhaka" });
};

export const formatDateRange = (start?: string, end?: string): string => {
  const from = formatDate(start);
  const to = formatDate(end);
  return !to || from === to ? from : `${from} to ${to}`;
};

export const formatFee = (amount: unknown): string => {
  const value = Number(amount);
  return value > 0 ? `BDT ${value.toLocaleString("en-US")}` : "Free";
};

export const plural = (count: number, one: string, many = `${one}s`) =>
  `${count.toLocaleString("en-US")} ${count === 1 ? one : many}`;

export const eventStatus = (event: Pick<EventItem, "startDate" | "endDate">, now = Date.now()): EventStatus => {
  const start = new Date(event.startDate || 0).getTime();
  const end = new Date(event.endDate || event.startDate || 0).getTime();
  if (now < start) return "upcoming";
  return now <= end ? "ongoing" : "finished";
};

export const paperTypeName: Record<PaperType, string> = {
  journal: "Journal article",
  conference: "Conference paper",
  "book chapter": "Book chapter",
};

export const authorLine = (names: string[], limit = 6) =>
  names.length > limit ? `${names.slice(0, limit).join(", ")} and ${names.length - limit} more` : names.join(", ");
