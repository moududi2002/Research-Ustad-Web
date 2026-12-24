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

/**
 * Names as they are normally written: "MD. RAIHAN ALI" → "Md. Raihan Ali",
 * "Walee, N. A." → "N. A. Walee".
 */
export const personName = (value: unknown): string => {
  let name = clean(value);
  const reversed = name.match(/^([^,]+), ?((?:[A-Z]\.?[ -]?)+)$/);
  if (reversed) name = `${reversed[2].trim()} ${reversed[1]}`;
  const own = name.replace(/\b(MD|MST|DR|SK)\b\.?/g, "");
  const shouted = /[A-Z]{3}/.test(own) && own === own.toUpperCase();
  return name
    .split(" ")
    .map((word) =>
      /^(MD|MST|DR|SK)\.?$/.test(word) || (shouted && /^[A-Z'’-]{2,}\.?$/.test(word))
        ? word[0] + word.slice(1).toLowerCase()
        : word
    )
    .join(" ");
};

/** Announcements are often copied from social media: leaves out emoji and the gaps around them. */
export const cleanNotice = (value: unknown): string =>
  cleanLines(
    cleanLines(value)
      .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u200d\ufe0f\u20e3]/gu, (character) =>
        /[©®™]/.test(character) ? character : ""
      )
      .replace(/\n ?([,.;:!?])/g, "$1")
      .replace(/ +([,.;:!?])(?=\s|$)/gm, "$1")
  );

/** Several lines as running text; a line without closing punctuation gets a full stop. */
export const oneLine = (text: string) =>
  text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index, lines) => (index < lines.length - 1 && !/[.!?:;,…]["”’)]?$/.test(line) ? `${line}.` : line))
    .join(" ");

/** The start of a text, cut between words. */
export const summary = (text: string, length = 160) => {
  const line = oneLine(text);
  return line.length <= length ? line : `${line.slice(0, length).replace(/[\s,;:.]+\S*$/, "")}…`;
};

/* Dates are shown in Dhaka time on the server and in the browser alike. */
export const formatDate = (value?: string, month: "long" | "short" = "long"): string => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "Asia/Dhaka" });
};

export const formatTime = (value?: string): string =>
  value && !Number.isNaN(Date.parse(value))
    ? new Date(value).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" })
    : "";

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
  // The date is still to be announced
  if (!event.startDate) return "upcoming";
  const start = new Date(event.startDate).getTime();
  // Without an end, an event counts as running for the rest of its day
  const end = event.endDate ? new Date(event.endDate).getTime() : start + 12 * 3_600_000;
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
