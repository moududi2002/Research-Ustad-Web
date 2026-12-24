import BackLink from "@/components/admin/BackLink";
import { NewEvent } from "@/components/admin/events/EventForm";
import { PageTitle } from "@/components/admin/ui";
import { getCandidates } from "@/lib/admin/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Add event" };

export default async function Page() {
  return (
    <>
      <BackLink href="/admin/dashboard/events">Events</BackLink>
      <PageTitle title="Add an event" />
      <NewEvent candidates={await getCandidates()} />
    </>
  );
}
