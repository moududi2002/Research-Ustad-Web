import JsonLd from "@/components/ui/JsonLd";
import Portrait from "@/components/ui/Portrait";
import Poster from "@/components/ui/Poster";
import { buttonClass, FactList, PageHeader, Wrap } from "@/components/ui/primitives";
import { getEvent } from "@/lib/data";
import { eventStatus, formatDateRange, formatTime, plural, summary } from "@/lib/format";
import { absolute, isOnline, offer, organization, shareImage, shareMeta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

// Each page is built on its first visit and refreshed at most once a minute
export const revalidate = 60;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) return { title: "Event not found" };
  return shareMeta({
    title: event.title,
    description:
      summary(event.description) ||
      `${[event.title, formatDateRange(event.startDate, event.endDate), event.location].filter(Boolean).join(", ")}. An event of Research Ustad.`,
    path: `/event/${event.slug}`,
    image: shareImage("event", event.slug),
  });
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
  // Addresses with the id lead to the one with the title
  if (event.slug !== id) permanentRedirect(`/event/${event.slug}`);
  const status = eventStatus(event);
  const seatsLeft = event.capacity - event.registered;
  const online = isOnline(event.location);

  return (
    <article>
      {/* Search engines take an event only with its date and place */}
      {event.startDate && event.location && (
        <JsonLd
          data={{
            "@type": "Event",
            name: event.title,
            description: summary(event.description, 300) || undefined,
            url: absolute(`/event/${event.slug}`),
            image: event.image ?? absolute(shareImage("event", event.slug)),
            startDate: event.startDate,
            endDate: event.endDate,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: `https://schema.org/${online ? "Online" : "Offline"}EventAttendanceMode`,
            location: online
              ? { "@type": "VirtualLocation", url: event.registrationLink ?? absolute(`/event/${event.slug}`) }
              : { "@type": "Place", name: event.location, address: event.location },
            offers: offer(event.fee, event.registrationLink ?? absolute(`/event/${event.slug}`), status !== "finished"),
            performer: event.speakers.length ? event.speakers.map((person) => ({ "@type": "Person", name: person.name })) : undefined,
            organizer: organization,
          }}
        />
      )}
      <PageHeader
        film="calendar"
        size="title"
        crumbs={[{ name: "Events", href: "/event" }, { name: event.title }]}
        kicker={
          status === "finished"
            ? "This event has ended"
            : status === "ongoing"
              ? "Happening now"
              : formatDateRange(event.startDate, event.endDate) || "Date to be announced"
        }
        title={event.title}
      />
      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:order-2 lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div className="border-t-[3px] border-ru-gold bg-ru-mist p-5 sm:p-7 lg:sticky lg:top-28">
            <Poster src={event.image} instead="calendar" alt={`Poster for ${event.title}`} sizes="(max-width: 1024px) 92vw, 440px" className="-mx-5 -mt-5 aspect-[3/2] bg-[#dbe6f3] sm:-mx-7 sm:-mt-7" />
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
                { label: "Time", value: event.startDate && `${formatTime(event.startDate)}, Bangladesh time` },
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
              <div className="ru-prose mt-7 border-l-[3px] border-ru-line pl-6 sm:pl-9" dangerouslySetInnerHTML={{ __html: event.agenda }} />
            </section>
          )}
          {event.speakers.length > 0 && (
            <section>
              <h2 className="ru-h2 text-ru-navy">Speakers</h2>
              <ul className="mt-7 space-y-4">
                {event.speakers.map((person) => (
                  <li key={person.name} className="flex gap-6 bg-ru-mist p-5 sm:p-6">
                    <Portrait src={person.photo} name={person.name} sizes="112px" className="w-24 shrink-0 self-start sm:w-28" />
                    <div>
                      <p className="ru-h3 text-ru-navy">
                        {person.slug ? (
                          <Link href={`/team-members/${person.slug}`} className="ru-link">
                            {person.name}
                          </Link>
                        ) : (
                          person.name
                        )}
                      </p>
                      <p className="mt-2 whitespace-pre-line text-ru-muted">{person.about}</p>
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
