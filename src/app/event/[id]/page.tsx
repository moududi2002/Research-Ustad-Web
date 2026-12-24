import Portrait from "@/components/ui/Portrait";
import Poster from "@/components/ui/Poster";
import { Breadcrumbs, buttonClass, FactList, Wrap } from "@/components/ui/primitives";
import { getEvent } from "@/lib/data";
import { eventStatus, formatDateRange, plural } from "@/lib/format";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: event.description.replace(/\s+/g, " ").slice(0, 180),
    alternates: { canonical: `/event/${id}` },
    openGraph: event.image ? { title: event.title, images: [event.image] } : undefined,
  };
}

const length = (minutes: number) => {
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${plural(hours, "hour")}${rest ? ` ${rest} minutes` : ""}`;
};

export default async function EventPage({ params }: Props) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();
  const status = eventStatus(event);
  const seatsLeft = event.capacity - event.registered;

  return (
    <article>
      <header className="border-b border-ru-line bg-ru-mist">
        <Wrap className="pb-12 pt-8 lg:pb-16 lg:pt-10">
          <Breadcrumbs items={[{ name: "Events", href: "/event" }, { name: event.title }]} />
          <p className={`mt-12 font-semibold lg:mt-16 ${status === "finished" ? "text-ru-muted" : "text-ru-rose-ink"}`}>
            {status === "finished" ? "This event has ended" : status === "ongoing" ? "Happening now" : formatDateRange(event.startDate, event.endDate)}
          </p>
          <h1 className="ru-title mt-3 max-w-[32ch] text-ru-navy">{event.title}</h1>
        </Wrap>
      </header>
      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:order-2 lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div className="lg:sticky lg:top-28">
            <Poster src={event.image} alt={`Poster for ${event.title}`} sizes="(max-width: 1024px) 92vw, 440px" className="aspect-[3/2]" />
            {status === "upcoming" && event.registrationLink && (
              <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className={buttonClass("navy", "mt-6 w-full")}>
                Register
                <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {status === "upcoming" && event.capacity > 0 && seatsLeft > 0 && (
              <p className="mt-3 text-[0.9375rem] text-ru-muted">
                {plural(seatsLeft, "place")} left of {event.capacity}
              </p>
            )}
            <FactList
              className="mt-7"
              items={[
                { label: "Date", value: formatDateRange(event.startDate, event.endDate) },
                { label: "Length", value: event.minutes > 0 && length(event.minutes) },
                { label: "Location", value: event.location },
                { label: "Fee", value: event.fee },
              ]}
            />
          </div>
        </aside>
        <div className="min-w-0 space-y-14 lg:order-1 lg:col-span-7">
          {event.description && (
            <div className="ru-lead max-w-[46rem] space-y-4">
              {event.description.split(/\n+/).map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          )}
          {event.agenda && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Agenda</h2>
              <div className="ru-prose mt-6 max-w-[46rem]" dangerouslySetInnerHTML={{ __html: event.agenda }} />
            </section>
          )}
          {event.speakers.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Speakers</h2>
              <ul className="mt-6 border-t-2 border-ru-navy">
                {event.speakers.map((person) => (
                  <li key={person.name} className="flex gap-6 border-b border-ru-line py-6">
                    <Portrait src={person.photo} name={person.name} sizes="112px" className="w-24 shrink-0 self-start sm:w-28" />
                    <div>
                      <p className="ru-h3 text-ru-navy">{person.name}</p>
                      <p className="mt-2 whitespace-pre-line text-ru-muted">{person.bio}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Wrap>
    </article>
  );
}
