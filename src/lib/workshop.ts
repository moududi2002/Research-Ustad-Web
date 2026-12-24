/**
 * Fees, dates and numbers of students from workshop.researchustad.org.
 *
 * They are kept there only, so a change made on that site shows here within a
 * minute and nothing has to be typed twice.
 */
import "server-only";
import { cache } from "react";
import { WORKSHOP_URL } from "./config";
import type { Programme } from "./types";

const date = (value: unknown) => (typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : undefined);

const toProgramme = (item: any): Programme => ({
  key: String(item?.key ?? ""),
  title: String(item?.title ?? ""),
  batch: String(item?.batch ?? ""),
  kind: item?.kind === "workshop" ? "workshop" : "course",
  url: String(item?.url ?? ""),
  registered: Number(item?.registered) || 0,
  settings: item?.settings
    ? {
        fee: Number(item.settings.fee) || 0,
        regularFee: Number(item.settings.regularFee) || 0,
        earlyBirdEndsAt: date(item.settings.earlyBirdEndsAt),
        opensAt: date(item.settings.opensAt),
        closesAt: date(item.settings.closesAt),
        startsAt: date(item.settings.startsAt),
        isOpen: item.settings.isOpen === true,
        closedReason: String(item.settings.closedReason ?? ""),
      }
    : undefined,
});

/** An unreachable workshop site gives an empty list; courses then show what is stored with them. */
export const getProgrammes = cache(async (fresh = false): Promise<Programme[]> => {
  try {
    const response = await fetch(`${WORKSHOP_URL}/api/class/site/programs`, {
      headers: { Accept: "application/json" },
      // The dashboard always asks anew; the public pages share one answer a minute
      ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const { programs } = await response.json();
    return (Array.isArray(programs) ? programs : []).map(toProgramme).filter((item) => item.key && item.url);
  } catch (error) {
    console.error("Could not load the programmes of the workshop site:", error instanceof Error ? error.message : error);
    return [];
  }
});

const address = (link: unknown) => String(link ?? "").trim().toLowerCase().replace(/[?#].*$/, "").replace(/\/+$/, "");

/** The programme chosen in the dashboard or, for older courses, the one whose page the course links to. */
export const programmeOf = (course: { workshopKey?: unknown; enrollLink?: unknown }, programmes: Programme[]) =>
  programmes.find((item) => item.key === course.workshopKey) ??
  (course.workshopKey ? undefined : programmes.find((item) => address(item.url) === address(course.enrollLink)));
