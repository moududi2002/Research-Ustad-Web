import EventList from "@/components/events/EventList";
import { MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { getEvents } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, seminars and conferences organized by Research Ustad.",
  alternates: { canonical: "/event" },
};

export default async function EventsPage() {
  const events = await getEvents();
  return (
    <>
      <PageHeader
        film="calendar"
        crumbs={[{ name: "News & Events" }, { name: "Events" }]}
        title="Events"
        lead="Workshops, seminars and conferences where our members meet, teach and present."
      />
      <Wrap className="py-14 lg:py-20">
        <EventList events={events} now={Date.now()} />
        <MoreLink href="/international-conferences" className="mt-10 text-ru-navy">
          Conferences our members have presented at
        </MoreLink>
      </Wrap>
    </>
  );
}
