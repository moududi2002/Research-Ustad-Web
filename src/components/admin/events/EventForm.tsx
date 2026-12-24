"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { saveEvent } from "@/lib/admin/actions";
import type { Candidate, EventInput } from "@/lib/admin/types";
import { useRef, useState, useTransition, type FormEvent } from "react";
import AddedNote from "../AddedNote";
import { AreaField, Choice, TextField } from "../fields";
import More from "../More";
import PeoplePicker from "../PeoplePicker";
import PhotoField from "../PhotoField";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

const empty: EventInput = {
  title: "",
  description: "",
  imageUrl: "",
  startDate: "",
  endDate: "",
  location: "",
  registrationLink: "",
  fee: "",
  capacity: "",
  agenda: "",
  speakers: [],
  place: "first",
};

/** Adds events one after another: after each one the form is empty again and the page stays. */
export function NewEvent({ candidates }: { candidates: Candidate[] }) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<{ id: string; name: string }[]>([]);
  const top = useRef<HTMLDivElement>(null);
  return (
    <div ref={top} className="scroll-mt-24">
      <AddedNote added={added} one="event" href="/admin/dashboard/events" />
      <EventForm
        key={round}
        candidates={candidates}
        onAdded={(event) => {
          setAdded((list) => [event, ...list]);
          setRound((count) => count + 1);
          top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
        }}
      />
    </div>
  );
}

export function EventForm({
  id,
  initial = empty,
  candidates,
  onAdded,
}: {
  id?: string;
  initial?: EventInput;
  candidates: Candidate[];
  onAdded?: (event: { id: string; name: string }) => void;
}) {
  const [input, setInput] = useState(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const set = (part: Partial<EventInput>) => setInput((old) => ({ ...old, ...part }));
  const waiting = (state: boolean) => setBusy((count) => count + (state ? 1 : -1));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || busy) return;
    setError("");
    start(async () => {
      try {
        const result = await saveEvent(id ?? null, input);
        if (!result.ok) return setError(result.message);
        toast(result);
        if (!id) onAdded?.({ id: String(result.data ?? ""), name: input.title.trim() });
      } catch {
        setError("The server could not be reached. Nothing was lost: check your connection and try again.");
      }
    });
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <Panel title="Event" text={id ? undefined : "Only the title is required."}>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-[17rem_minmax(0,1fr)]">
          <PhotoField label="Poster" shape="poster" value={input.imageUrl} onChange={(imageUrl) => set({ imageUrl })} onBusy={waiting} />
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <TextField label="Title" required maxLength={200} className="sm:col-span-2" value={input.title} onChange={(event) => set({ title: event.target.value })} />
            <TextField label="Starts" type="datetime-local" value={input.startDate} onChange={(event) => set({ startDate: event.target.value })} hint="Bangladesh time" />
            <TextField label="Ends" type="datetime-local" min={input.startDate} value={input.endDate} onChange={(event) => set({ endDate: event.target.value })} />
          </div>
          <AreaField label="Description" className="md:col-span-2" value={input.description} onChange={(event) => set({ description: event.target.value })} />
          <TextField label="Where" placeholder="Zoom, or the address" className="md:col-span-2" value={input.location} onChange={(event) => set({ location: event.target.value })} />
          <TextField
            label="Registration link"
            inputMode="url"
            autoComplete="off"
            placeholder="https://"
            className="md:col-span-2"
            value={input.registrationLink}
            onChange={(event) => set({ registrationLink: event.target.value })}
          />
          <div className="grid gap-5 sm:grid-cols-3 md:col-span-2">
            <TextField label="Fee in BDT" type="number" min={0} inputMode="numeric" value={input.fee} onChange={(event) => set({ fee: event.target.value })} hint="Empty means free" />
            <TextField label="Seats" type="number" min={1} inputMode="numeric" value={input.capacity} onChange={(event) => set({ capacity: event.target.value })} hint="Empty means no limit is shown" />
            {!id && (
              <Choice
                label="Place in the list"
                value={input.place ?? "first"}
                onChange={(place) => set({ place })}
                options={[
                  { value: "first", name: "First" },
                  { value: "last", name: "Last" },
                ]}
              />
            )}
          </div>
        </div>
      </Panel>

      <Panel title="Speakers">
        <PeoplePicker one="speaker" aboutLabel="About the speaker" long candidates={candidates} value={input.speakers} onChange={(speakers) => set({ speakers })} onBusy={waiting} />
      </Panel>

      <More title="Agenda" open={!!id}>
        <AreaField label="Agenda" value={input.agenda} onChange={(event) => set({ agenda: event.target.value })} hint="One item on each line. Begin a line with - for a point." />
      </More>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending || busy > 0} className={actionClass("navy", "min-h-12 px-7")}>
          {busy > 0 ? "Waiting for the photo…" : pending ? "Saving…" : id ? "Save changes" : "Add event"}
        </button>
        <FormMessage message={error} />
      </div>
    </form>
  );
}
