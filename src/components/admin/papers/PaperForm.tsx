"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { savePaper } from "@/lib/admin/actions";
import type { Candidate, PaperInput } from "@/lib/admin/types";
import { paperTypeName } from "@/lib/format";
import type { PaperType } from "@/lib/types";
import { useRef, useState, useTransition, type FormEvent } from "react";
import AddedNote from "../AddedNote";
import { AreaField, Choice, SelectField, TagField, TextField } from "../fields";
import More from "../More";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";
import AuthorField from "./AuthorField";

const empty: PaperInput = {
  title: "",
  year: "",
  type: "journal",
  ongoing: false,
  venue: "",
  link: "",
  rank: "",
  abstract: "",
  keywords: [],
  researchArea: "",
  volume: "",
  impactFactor: "",
  citations: "",
  funding: "",
  authors: [],
};

const venueLabel: Record<PaperType, string> = { journal: "Journal", conference: "Conference", "book chapter": "Book" };

/** Adds papers one after another: after each one the form is empty again and the page stays. */
export function NewPaper({ candidates, base, year }: { candidates: Candidate[]; base: string; year: number }) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<{ id: string; name: string }[]>([]);
  const top = useRef<HTMLDivElement>(null);
  return (
    <div ref={top} className="scroll-mt-24">
      <AddedNote added={added} one="paper" href={base} />
      <PaperForm
        key={round}
        initial={{ ...empty, year: String(year) }}
        candidates={candidates}
        onAdded={(paper) => {
          setAdded((list) => [paper, ...list]);
          setRound((count) => count + 1);
          top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
        }}
      />
    </div>
  );
}

export function PaperForm({
  id,
  initial,
  candidates,
  onAdded,
}: {
  id?: string;
  initial: PaperInput;
  candidates: Candidate[];
  onAdded?: (paper: { id: string; name: string }) => void;
}) {
  const [input, setInput] = useState(initial);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const set = (part: Partial<PaperInput>) => {
    setError("");
    setInput((old) => ({ ...old, ...part }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    if (input.authors.length === 0) return setError("Add at least one author.");
    setError("");
    start(async () => {
      try {
        const result = await savePaper(id ?? null, input);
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
      <Panel title="Paper">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <AreaField
            label="Title"
            required
            rows={2}
            maxLength={500}
            className="sm:col-span-2 lg:col-span-6 [&_textarea]:min-h-12"
            value={input.title}
            onChange={(event) => set({ title: event.target.value.replace(/\s*\n\s*/g, " ") })}
          />
          <Choice
            label="State"
            className="lg:col-span-2"
            value={input.ongoing ? "ongoing" : "published"}
            onChange={(value) => set({ ongoing: value === "ongoing" })}
            options={[
              { value: "published", name: "Published" },
              { value: "ongoing", name: "Ongoing" },
            ]}
          />
          <SelectField
            label="Type"
            className="lg:col-span-2"
            value={input.type}
            onChange={(event) => set({ type: event.target.value as PaperType })}
            options={Object.entries(paperTypeName).map(([value, name]) => ({ value, name }))}
          />
          <TextField
            label="Year"
            type="number"
            required
            min={1950}
            max={2100}
            inputMode="numeric"
            className="lg:col-span-2"
            value={input.year}
            onChange={(event) => set({ year: event.target.value })}
          />
          <TextField
            label={venueLabel[input.type]}
            className="sm:col-span-2 lg:col-span-4"
            value={input.venue}
            onChange={(event) => set({ venue: event.target.value })}
            hint={input.ongoing ? "Leave it empty until it is known" : undefined}
          />
          <SelectField
            label="Ranking"
            className="lg:col-span-2"
            value={input.rank}
            onChange={(event) => set({ rank: event.target.value })}
            options={[{ value: "", name: "None" }, ...["Q1", "Q2", "Q3", "Q4"].map((name) => ({ value: name, name }))]}
          />
          <TextField
            label="Link or DOI"
            inputMode="url"
            autoComplete="off"
            placeholder="https://doi.org/10.…"
            className="sm:col-span-2 lg:col-span-6"
            value={input.link}
            onChange={(event) => set({ link: event.target.value })}
          />
        </div>
      </Panel>

      <Panel title="Authors" text="In the order of the paper.">
        <AuthorField candidates={candidates} value={input.authors} onChange={(authors) => set({ authors })} />
      </Panel>

      <Panel title="Abstract and keywords">
        <div className="space-y-5">
          <AreaField label="Abstract" value={input.abstract} onChange={(event) => set({ abstract: event.target.value })} />
          <TagField
            label="Keywords"
            value={input.keywords}
            onChange={(keywords) => set({ keywords })}
            hint="Press Enter after each one, or paste a list with commas. They decide the research field on the website."
          />
          <TextField label="Research area" value={input.researchArea} onChange={(event) => set({ researchArea: event.target.value })} />
        </div>
      </Panel>

      <More title="Volume, citations and funding" open={!!id && !!(input.volume || input.impactFactor || input.citations || input.funding)}>
        <div className="grid gap-5 sm:grid-cols-3">
          <TextField label="Volume" value={input.volume} onChange={(event) => set({ volume: event.target.value })} />
          <TextField label="Impact factor" type="number" min={0} step="any" inputMode="decimal" value={input.impactFactor} onChange={(event) => set({ impactFactor: event.target.value })} />
          <TextField label="Citations" type="number" min={0} inputMode="numeric" value={input.citations} onChange={(event) => set({ citations: event.target.value })} />
          <TextField label="Funding" className="sm:col-span-3" value={input.funding} onChange={(event) => set({ funding: event.target.value })} />
        </div>
      </More>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className={actionClass("navy", "min-h-12 px-7")}>
          {pending ? "Saving…" : id ? "Save changes" : "Add paper"}
        </button>
        <FormMessage message={error} />
      </div>
    </form>
  );
}
