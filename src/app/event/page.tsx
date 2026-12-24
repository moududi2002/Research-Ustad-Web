import JsonLd from "@/components/ui/JsonLd";
import { CourseCard, LeadCourse } from "@/components/courses/CoursePanels";
import EventList from "@/components/events/EventList";
import FilmBand from "@/components/ui/FilmBand";
import { ButtonLink, Heading, PageHeader, Wrap } from "@/components/ui/primitives";
import { getCourses, getEvents } from "@/lib/data";
import { itemList, pageMeta } from "@/lib/seo";

export const revalidate = 60;
export const metadata = pageMeta("/event");

export default async function EventsPage() {
  const [events, courses] = await Promise.all([getEvents(), getCourses()]);
  const open = courses.filter((course) => course.open);
  return (
    <>
      <JsonLd data={itemList(events.map((event) => ({ name: event.title, path: `/event/${event.slug}` })))} />
      <PageHeader
        film="calendar"
        crumbs={[{ name: "News & Events" }, { name: "Events" }]}
        title="Events"
        lead="Workshops, seminars and conferences where our members meet, teach and present."
      />
      <Wrap className="space-y-20 py-14 lg:space-y-28 lg:py-20">
        {events.length > 0 ? (
          <div>
            <EventList events={events} now={Date.now()} />
          </div>
        ) : (
          <div className="border-l-[3px] border-ru-gold bg-ru-mist p-7 sm:p-10">
            <h2 className="ru-title text-ru-navy">No events are scheduled right now.</h2>
            <p className="mt-3 max-w-[40rem] text-ru-muted">
              New dates appear here as soon as they are set.
              {open.length > 0 && " Until then, this is what you can join today."}
            </p>
          </div>
        )}

        {open.length > 0 && (
          <section>
            <Heading link={{ name: "All courses and workshops", href: "/course" }}>Open for enrolment</Heading>
            <div className="mt-9">
              {open.length === 1 ? (
                <LeadCourse course={open[0]} />
              ) : (
                <ul className="grid gap-5 md:grid-cols-2">
                  {open.slice(0, 4).map((course) => (
                    <li key={course.id}>
                      <CourseCard course={course} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        <FilmBand film="globe" title="Where our members have presented">
          <p className="ru-lead mt-5 max-w-[32rem]">
            International conferences our researchers have taken part in, with the papers they brought.
          </p>
          <ButtonLink href="/international-conferences" className="mt-8 self-start">
            See the conferences
          </ButtonLink>
        </FilmBand>
      </Wrap>
    </>
  );
}
