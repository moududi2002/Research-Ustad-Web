import BackLink from "@/components/admin/BackLink";
import { EventForm } from "@/components/admin/events/EventForm";
import DeleteItem from "@/components/admin/items/DeleteItem";
import ViewLink from "@/components/admin/ViewLink";
import { PageTitle } from "@/components/admin/ui";
import { getCandidates, getEventForEdit } from "@/lib/admin/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Edit event" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [input, candidates] = await Promise.all([getEventForEdit(id), getCandidates()]);
  if (!input) notFound();
  return (
    <>
      <BackLink href="/admin/dashboard/events">Events</BackLink>
      <PageTitle title={input.title || "No title"}>
        <ViewLink href={`/event/${id}`}>View event page</ViewLink>
      </PageTitle>
      <EventForm id={id} initial={input} candidates={candidates} />
      <DeleteItem kind="events" id={id} title={input.title} />
    </>
  );
}
