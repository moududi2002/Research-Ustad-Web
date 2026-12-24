"use client";

import type { AuthorInput, Candidate } from "@/lib/admin/types";
import { plainName } from "@/lib/people";
import { Plus, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import SortableList from "../SortableList";
import Thumb from "../Thumb";
import { actionClass } from "../ui";

const ROLES = ["Author", "First Author", "Corresponding Author", "Co-Author"];

/** Authors in the order of the paper. Members of the team are recognised by name and linked to their profile. */
export default function AuthorField({ candidates, value, onChange }: { candidates: Candidate[]; value: AuthorInput[]; onChange: (value: AuthorInput[]) => void }) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef(value.length);

  const words = draft.toLowerCase().split(/\s+/).filter(Boolean);
  const free = candidates.filter((person) => !value.some((author) => author.memberId === person.memberId));
  const found = words.length ? free.filter((person) => words.every((word) => person.name.toLowerCase().includes(word))).slice(0, 6) : [];
  const typed = draft.trim();
  const options = [
    ...found.map((person) => ({ key: person.key, person, name: person.name })),
    ...(typed.length > 1 && !found.some((person) => plainName(person.name) === plainName(typed)) ? [{ key: "typed", person: undefined, name: typed }] : []),
  ];

  const author = (name: string, person?: Candidate): AuthorInput => ({ id: `new-${next.current++}`, name, memberId: person?.memberId, role: "Author" });
  const add = (name: string, person?: Candidate) => {
    onChange([...value, author(name, person)]);
    setDraft("");
    setActive(0);
    input.current?.focus();
  };
  /** A pasted author line: "A. Rahman, D. Kundu and M. Ali". */
  const addMany = (text: string) => {
    const names = text
      .split(/[;\n]/.test(text) ? /[;\n]+/ : /,|\s+(?:and|&)\s+/i)
      .map((name) => name.replace(/^\s*(?:and|&)\s+/i, "").replace(/[\d*†‡]+$/, "").trim())
      .filter((name) => name.length > 1);
    const known = new Set(value.map((item) => plainName(item.name)));
    const fresh = names.filter((name) => !known.has(plainName(name)) && known.add(plainName(name)));
    onChange([
      ...value,
      ...fresh.map((name) => {
        const person = free.find((item) => plainName(item.name) === plainName(name));
        return author(person?.name ?? name, person);
      }),
    ]);
    setDraft("");
  };

  return (
    <div>
      {value.length > 0 && (
        <div className="mb-4">
          <SortableList items={value} onOrder={onChange} nameOf={(item) => item.name} short>
            {(item) => {
              const person = candidates.find((candidate) => candidate.memberId === item.memberId);
              return (
                <span className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span className="flex min-w-0 flex-1 basis-40 items-center gap-3">
                    {item.memberId && <Thumb src={person?.photo} name={item.name} className="size-9 max-sm:hidden" />}
                    <span className="min-w-0 leading-snug">
                      <span className="block font-semibold text-ru-navy">{item.name}</span>
                      <span className="text-[0.8125rem] text-ru-muted">{item.memberId ? "Linked to the profile" : "Not on the team"}</span>
                    </span>
                  </span>
                  <span className="flex min-w-0 items-center gap-1 max-sm:w-full">
                    <select
                      aria-label={`Role of ${item.name}`}
                      value={item.role}
                      onChange={(event) => onChange(value.map((other) => (other.id === item.id ? { ...other, role: event.target.value } : other)))}
                      className="ru-field-box min-h-10 min-w-0 truncate py-1 pl-3 text-[0.9375rem] max-sm:bg-[position:right_0.6rem_center] max-sm:pl-2.5 max-sm:pr-7 sm:w-auto"
                    >
                      {[...new Set([...ROLES, item.role])].map((role) => (
                        <option key={role}>{role}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      title="Remove"
                      onClick={() => onChange(value.filter((other) => other.id !== item.id))}
                      className={actionClass("quiet", "size-10 min-h-10 shrink-0 p-0")}
                    >
                      <X aria-hidden className="size-4.5" />
                      <span className="sr-only">Remove {item.name}</span>
                    </button>
                  </span>
                </span>
              );
            }}
          </SortableList>
        </div>
      )}
      <div className="relative max-w-2xl">
        <label htmlFor={id} className="block text-[0.9375rem] font-semibold text-ru-navy">
          Add an author
        </label>
        <input
          ref={input}
          id={id}
          role="combobox"
          aria-expanded={options.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={options.length ? `${id}-${Math.min(active, options.length - 1)}` : undefined}
          aria-describedby={`${id}-hint`}
          autoComplete="off"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setActive(0);
          }}
          onPaste={(event) => {
            const text = event.clipboardData.getData("text");
            if (!/[,;\n]|\s(and|&)\s/i.test(text)) return;
            event.preventDefault();
            addMany(text);
          }}
          onKeyDown={(event) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
            if (step && options.length) {
              event.preventDefault();
              setActive((active + step + options.length) % options.length);
            } else if (event.key === "Escape") setDraft("");
            else if (event.key === "Enter") {
              event.preventDefault();
              const option = options[Math.min(active, options.length - 1)];
              if (option) add(option.name, option.person);
            }
          }}
          className="ru-field-box mt-1.5"
        />
        <p id={`${id}-hint`} className="mt-1.5 text-[0.875rem] leading-snug text-ru-muted">
          Type a name, or paste the whole author line of the paper
        </p>
        <ul id={`${id}-list`} role="listbox" aria-label="Matching names" className="absolute inset-x-0 top-[4.9rem] z-20 border border-ru-navy bg-white shadow-[0_18px_40px_-18px_rgb(7_31_68/0.5)] empty:hidden">
          {options.map((option, index) => (
            <li
              key={option.key}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === Math.min(active, options.length - 1)}
              // Before the field loses the focus
              onPointerDown={(event) => {
                event.preventDefault();
                add(option.name, option.person);
              }}
              onPointerEnter={() => setActive(index)}
              className="flex min-h-12 cursor-pointer items-center gap-3 px-3.5 py-2 aria-selected:bg-[#e9f1fa]"
            >
              {option.person ? (
                <>
                  <Thumb src={option.person.photo} name={option.name} className="size-8" />
                  <span className="min-w-0 truncate font-semibold text-ru-navy">{option.name}</span>
                  <span className="ml-auto shrink-0 text-[0.875rem] text-ru-muted">{option.person.about}</span>
                </>
              ) : (
                <>
                  <Plus aria-hidden className="size-4.5 text-ru-navy" />
                  <span className="min-w-0 truncate">
                    Add <span className="font-semibold text-ru-navy">{option.name}</span>, not on the team
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
