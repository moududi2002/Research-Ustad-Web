"use client";

import Poster from "@/components/ui/Poster";
import { EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { eventStatus, formatDateRange } from "@/lib/format";
import type { EventItem, EventStatus } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const tabs: { key: "" | EventStatus; name: string }[] = [
  { key: "", name: "All" },
  { key: "upcoming", name: "Upcoming" },
  { key: "ongoing", name: "Happening now" },
  { key: "finished", name: "Past" },
];

export default function EventList({ events, now }: { events: EventItem[]; now: number }) {
  const [tab, setTab] = useState<"" | EventStatus>("");

  if (events.length === 0) {
    return (
      <EmptyNote title="No events are scheduled right now.">
        New dates appear here as soon as they are set. Courses and workshops you can join today are on the{" "}
        <Link href="/course" className="ru-link font-semibold text-ru-navy">
          Academy page
        </Link>
        .
      </EmptyNote>
    );
  }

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
      <div role="group" aria-label="Filter events" className="mb-4 flex flex-wrap gap-x-8 gap-y-1">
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
                tab === key ? "border-ru-rose text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {name}
            </button>
          ))}
      </div>
      <ul className="border-t-2 border-ru-navy">
        {shown.map(({ event, status }) => (
          <li key={event.id} className="group grid gap-x-12 gap-y-6 border-b border-ru-line py-9 lg:grid-cols-12">
            <Link href={`/event/${event.id}`} tabIndex={-1} aria-hidden className="lg:col-span-4">
              <Poster src={event.image} alt="" sizes="(max-width: 1024px) 92vw, 410px" className="aspect-[3/2]" />
            </Link>
            <div className="lg:col-span-8 lg:self-center">
              <p className={cn("font-semibold", status === "finished" ? "text-ru-muted" : "text-ru-rose-ink")}>
                {status === "ongoing" ? "Happening now, " : ""}
                {formatDateRange(event.startDate, event.endDate)}
              </p>
              <h2 className="mt-2 font-ru-display text-[clamp(1.35rem,1.2rem+0.8vw,1.85rem)] leading-tight tracking-[-0.02em] text-ru-navy">
                <Link href={`/event/${event.id}`} className="ru-hoverline">
                  {event.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-[42rem] text-ru-muted line-clamp-3">{event.description}</p>
              <p className="mt-4 text-[0.9375rem] text-ru-ink">{[event.location, event.fee].filter(Boolean).join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
