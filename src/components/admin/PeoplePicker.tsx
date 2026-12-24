"use client";

import { loadLmsTeachers } from "@/lib/admin/actions";
import type { Candidate, ChosenPerson } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { ArrowUp, LoaderCircle, Plus, Search, X } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { AreaField, TextField } from "./fields";
import PhotoField from "./PhotoField";
import Thumb from "./Thumb";
import { actionClass } from "./ui";

type Lms = { state: "loading" } | { state: "failed"; message: string } | { state: "ready"; people: Candidate[] };

const plain = (name: string) => name.toLowerCase().replace(/\b(dr|md|mst|prof|sk)\b\.?/g, "").replace(/[^\p{L}]+/gu, " ").trim();

/**
 * Teachers or speakers: chosen from the team, from the LMS of the workshop
 * site, or typed in when they are in neither.
 */
export default function PeoplePicker({
  one,
  aboutLabel,
  long = false,
  candidates,
  value,
  onChange,
  onBusy,
}: {
  one: "teacher" | "speaker";
  aboutLabel: string;
  /** The line about a person may be a paragraph. */
  long?: boolean;
  candidates: Candidate[];
  value: ChosenPerson[];
  onChange: (value: ChosenPerson[]) => void;
  onBusy?: (busy: boolean) => void;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(value.length === 0);
  const [typing, setTyping] = useState(false);
  const [lms, setLms] = useState<Lms>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!open) return;
    let left = false;
    setLms({ state: "loading" });
    loadLmsTeachers()
      .then((result) => {
        if (left) return;
        if (!result.ok) return setLms({ state: "failed", message: result.message });
        // Someone who is on the team is chosen from there, so the course page can link the profile
        const names = new Set(candidates.map((person) => plain(person.name)));
        const ids = new Set(candidates.map((person) => person.memberId));
        setLms({
          state: "ready",
          people: (result.data ?? []).filter((person) => !ids.has(person.teamMemberId) && !names.has(plain(person.name))),
        });
      })
      .catch(() => !left && setLms({ state: "failed", message: "The workshop site could not be reached." }));
    return () => {
      left = true;
    };
  }, [open, attempt, candidates]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const isChosen = (person: Candidate) =>
    value.some((item) => (person.memberId ? item.memberId === person.memberId : !item.memberId && item.name === person.name));
  const matching = (people: Candidate[]) =>
    people.filter((person) => !isChosen(person) && words.every((word) => `${person.name} ${person.about}`.toLowerCase().includes(word)));
  const team = matching(candidates);
  const guests = lms.state === "ready" ? matching(lms.people) : [];

  const add = (person: Candidate) => {
    onChange([...value, { name: person.name, imageUrl: person.photo ?? "", about: long ? "" : person.about, memberId: person.memberId }]);
    setQuery("");
  };
  const change = (index: number, part: Partial<ChosenPerson>) => onChange(value.map((item, place) => (place === index ? { ...item, ...part } : item)));
  const About = long ? AreaField : TextField;

  return (
    <div>
      {value.length > 0 && (
        <ul className="mb-5 space-y-3">
          {value.map((person, index) => (
            <li key={`${person.memberId ?? ""}${person.name}`} className={cn("flex flex-wrap items-start gap-x-4 gap-y-3 border border-ru-line bg-ru-mist p-3.5 sm:p-4", !long && "sm:flex-nowrap")}>
              <Thumb src={person.imageUrl || undefined} name={person.name} className="size-14" />
              <div className="min-w-0 flex-1 leading-snug">
                <p className="font-semibold text-ru-navy">{person.name}</p>
                <p className="mt-0.5 text-[0.875rem] text-ru-muted">
                  {person.memberId ? "Team member: name and photo follow the profile" : "Not on the team page"}
                </p>
              </div>
              <div className={cn("flex shrink-0", !long && "sm:order-last")}>
                {index > 0 && (
                  <button
                    type="button"
                    title="Move up"
                    onClick={() => {
                      const next = [...value];
                      next.splice(index - 1, 0, ...next.splice(index, 1));
                      onChange(next);
                    }}
                    className={actionClass("quiet", "size-11 p-0")}
                  >
                    <ArrowUp aria-hidden className="size-4.5" />
                    <span className="sr-only">Move {person.name} up</span>
                  </button>
                )}
                <button
                  type="button"
                  title="Remove"
                  onClick={() => onChange(value.filter((_, place) => place !== index))}
                  className={actionClass("quiet", "size-11 p-0")}
                >
                  <X aria-hidden className="size-4.5" />
                  <span className="sr-only">Remove {person.name}</span>
                </button>
              </div>
              <About
                label={aboutLabel}
                className={cn("w-full", !long && "sm:w-72 sm:shrink-0")}
                placeholder={person.memberId && !long ? "From the profile" : undefined}
                value={person.about}
                onChange={(event) => change(index, { about: event.target.value })}
              />
            </li>
          ))}
        </ul>
      )}

      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className={actionClass("line")}>
          <Plus aria-hidden className="size-4.5" />
          Add another {one}
        </button>
      ) : (
        <div className="border border-ru-line">
          <label htmlFor={id} className="relative block border-b border-ru-line">
            <span className="sr-only">Search for a {one}</span>
            <Search aria-hidden className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ru-muted" />
            <input
              id={id}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                event.preventDefault();
                const [first] = [...team, ...guests];
                if (first && query) add(first);
              }}
              placeholder={`Search for a ${one}`}
              className="min-h-12 w-full bg-white pl-11 pr-4 text-base outline-none placeholder:text-[#64718a] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ru-navy"
            />
          </label>
          <div className="max-h-80 overflow-y-auto overscroll-contain bg-white" tabIndex={-1}>
            <Group title="Research Ustad team">
              {team.length === 0 && <Note>{query ? "No team member matches." : "Everybody is chosen."}</Note>}
              {team.map((person) => (
                <Row key={person.key} person={person} onAdd={() => add(person)} />
              ))}
            </Group>
            <Group title="Other teachers in the workshop LMS">
              {lms.state === "loading" && (
                <Note>
                  <LoaderCircle aria-hidden className="mr-2 inline size-4 animate-spin" />
                  Loading
                </Note>
              )}
              {lms.state === "failed" && (
                <Note>
                  {lms.message}{" "}
                  <button type="button" onClick={() => setAttempt(attempt + 1)} className="cursor-pointer font-semibold text-ru-navy underline underline-offset-2">
                    Try again
                  </button>
                </Note>
              )}
              {lms.state === "ready" && guests.length === 0 && <Note>{query ? "No LMS teacher matches." : "Every LMS teacher is on the team or already chosen."}</Note>}
              {guests.map((person) => (
                <Row key={person.key} person={person} onAdd={() => add(person)} />
              ))}
            </Group>
          </div>
          <div className="border-t border-ru-line bg-white p-3">
            {typing ? (
              <Typed
                one={one}
                onBusy={onBusy}
                onClose={() => setTyping(false)}
                onAdd={(person) => {
                  onChange([...value, person]);
                  setTyping(false);
                }}
              />
            ) : (
              <button type="button" onClick={() => setTyping(true)} className={actionClass("quiet")}>
                <Plus aria-hidden className="size-4.5" />
                Someone who is in neither list
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const Group = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h3 className="sticky top-0 z-[1] bg-[#e9f1fa] px-4 py-1.5 text-[0.875rem] font-semibold text-ru-navy">{title}</h3>
    <ul>{children}</ul>
  </section>
);

const Note = ({ children }: { children: ReactNode }) => <li className="px-4 py-3 text-[0.9375rem] text-ru-muted">{children}</li>;

const Row = ({ person, onAdd }: { person: Candidate; onAdd: () => void }) => (
  <li className="border-b border-ru-line last:border-b-0">
    <button type="button" onClick={onAdd} className="group flex w-full cursor-pointer items-center gap-3.5 px-4 py-2 text-left hover:bg-[#f7faff] focus-visible:-outline-offset-2">
      <Thumb src={person.photo} name={person.name} className="size-10" />
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block truncate font-semibold text-ru-navy">{person.name}</span>
        {person.about && <span className="block truncate text-[0.875rem] text-ru-muted">{person.about}</span>}
      </span>
      <Plus aria-hidden className="size-4.5 shrink-0 text-ru-muted group-hover:text-ru-navy" />
    </button>
  </li>
);

function Typed({ one, onAdd, onClose, onBusy }: { one: string; onAdd: (person: ChosenPerson) => void; onClose: () => void; onBusy?: (busy: boolean) => void }) {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [busy, setBusy] = useState(false);
  const add = () => name.trim() && !busy && onAdd({ name: name.trim(), imageUrl: photo, about: "" });
  return (
    <div className="grid gap-4 p-2 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <PhotoField
        label="Photo"
        value={photo}
        onChange={setPhoto}
        onBusy={(state) => {
          setBusy(state);
          onBusy?.(state);
        }}
      />
      <div>
        <TextField
          label={`Name of the ${one}`}
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            add();
          }}
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={!name.trim() || busy} onClick={add} className={actionClass("navy")}>
            {busy ? "Waiting for the photo…" : `Add ${one}`}
          </button>
          <button type="button" onClick={onClose} className={actionClass("line")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
