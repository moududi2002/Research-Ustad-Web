"use client";

import Poster from "@/components/ui/Poster";
import { cn } from "@/lib/cn";
import { eventStatus, formatDate, formatDateRange } from "@/lib/format";
import type { EventItem, EventStatus } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const tabs: { key: "" | EventStatus; name: string }[] = [
  { key: "", name: "All" },
  { key: "upcoming", name: "Upcoming" },
  { key: "ongoing", name: "Happening now" },
  { key: "finished", name: "Past" },
];

const part = (value: string | undefined, options: Intl.DateTimeFormatOptions) =>
  value ? new Date(value).toLocaleDateString("en-GB", { ...options, timeZone: "Asia/Dhaka" }) : "";

export default function EventList({ events, now }: { events: EventItem[]; now: number }) {
  const [tab, setTab] = useState<"" | EventStatus>("");

  const dated = events.map((event) => ({ event, status: eventStatus(event, now) }));
  const order: Record<EventStatus, number> = { ongoing: 0, upcoming: 1, finished: 2 };
  const time = (event: EventItem) => new Date(event.startDate || 0).getTime();
  const shown = dated
    .filter((item) => !tab || item.status === tab)
    .sort(
      (a, b) =>
        order[a.status] - order[b.status] ||
        (a.status === "finished" ? time(b.event) - time(a.event) : time(a.event) - time(b.event))
    );

  return (
    <>
      <div role="group" aria-label="Filter events" className="mb-7 flex flex-wrap gap-x-8 gap-y-1">
        {tabs
          .filter(({ key }) => !key || dated.some((item) => item.status === key))
          .map(({ key, name }) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors",
                tab === key ? "border-ru-gold text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {name}
            </button>
          ))}
      </div>
      <ul className="space-y-5">
        {shown.map(({ event, status }) => {
          const past = status === "finished";
          return (
            <li key={event.id}>
              <Link href={`/event/${event.slug}`} className="group grid bg-ru-mist lg:grid-cols-12">
                {/* The date reads like a page torn from a calendar */}
                <span
                  className={cn(
                    "flex items-baseline gap-3 p-6 lg:col-span-2 lg:flex-col lg:items-center lg:justify-center lg:gap-1 lg:text-center",
                    past ? "bg-[#dbe6f3] text-ru-navy" : "bg-ru-navy text-white"
                  )}
                >
                  <span className="font-ru-display text-[clamp(2.75rem,2rem+2.4vw,4.25rem)] leading-none tracking-[-0.04em]">
                    {part(event.startDate, { day: "numeric" })}
                  </span>
                  <span className={cn("font-semibold", !past && "text-ru-gold")}>
                    {part(event.startDate, { month: "long", year: "numeric" })}
                  </span>
                </span>
                <Poster
                  src={event.image}
                  alt=""
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className={cn("aspect-[3/2] bg-[#e6eef8] lg:col-span-4 lg:block lg:aspect-auto lg:min-h-[17rem]", !event.image && "hidden")}
                />
                <span className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-6 lg:p-11">
                  <span className={cn("font-semibold", past ? "text-ru-muted" : "text-ru-gold-ink")}>
                    {[
                      status === "ongoing" ? "Happening now" : past ? "Ended" : "Upcoming",
                      // One-day events already show their date beside this
                      event.endDate && formatDate(event.startDate) !== formatDate(event.endDate) && formatDateRange(event.startDate, event.endDate),
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                  <span role="heading" aria-level={2} className="ru-title mt-2 text-ru-navy">
                    <span className="ru-hoverline">{event.title}</span>
                  </span>
                  <span className="mt-3 text-ru-muted line-clamp-3">{event.description}</span>
                  <span className="mt-4 text-[0.9375rem] font-medium">{[event.location, event.fee].filter(Boolean).join(", ")}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
