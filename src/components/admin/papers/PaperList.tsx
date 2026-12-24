"use client";

import type { AdminPaper } from "@/lib/admin/types";
import { authorLine, paperTypeName, plural } from "@/lib/format";
import { ChevronRight, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import StateTag from "../StateTag";
import { actionClass, PageTitle } from "../ui";

const STEP = 40;

/** Papers by year, as on the website. An admin sees all of them, a member the ones they added. */
export default function PaperList({ papers, base, admin }: { papers: AdminPaper[]; base: string; admin: boolean }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [type, setType] = useState("");
  const [shown, setShown] = useState(STEP);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = papers.filter((paper) => {
    if (type && paper.type !== type) return false;
    if (state === "pending" && paper.state === "approved") return false;
    if (state === "published" && paper.ongoing) return false;
    if (state === "ongoing" && !paper.ongoing) return false;
    const text = [paper.title, paper.venue, paper.by, paper.year, ...paper.authors].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const visible = found.slice(0, shown);
  const years = [...new Set(visible.map((paper) => paper.year))];
  const waiting = papers.filter((paper) => paper.state !== "approved").length;
  const filter = (set: (value: string) => void) => (event: { target: { value: string } }) => {
    set(event.target.value);
    setShown(STEP);
  };

  return (
    <>
      <PageTitle
        title={admin ? "Papers" : "My papers"}
        text={`${plural(papers.length, "paper")}${admin ? "" : " added by you"}${waiting ? `, ${waiting} waiting for approval` : ""}.`}
      >
        <Link href={`${base}/new`} className={actionClass("navy")}>
          <Plus aria-hidden className="size-4.5" />
          Add paper
        </Link>
      </PageTitle>

      {papers.length === 0 ? (
        <p className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
          {admin ? "There is no paper yet." : "You have not added a paper yet. Add one, and it appears on the website after an admin has approved it."}
        </p>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_14rem_12rem]">
            <label className="relative block sm:col-span-2 lg:col-span-1">
              <span className="sr-only">Search papers by title, author or journal</span>
              <Search aria-hidden className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ru-muted" />
              <input type="search" value={query} onChange={filter(setQuery)} placeholder="Title, author, journal or year" className="ru-field-box pl-11" />
            </label>
            <select aria-label="Show by state" value={state} onChange={filter(setState)} className="ru-field-box">
              <option value="">Every state</option>
              <option value="pending">Waiting for approval ({waiting})</option>
              <option value="published">Published</option>
              <option value="ongoing">Ongoing</option>
            </select>
            <select aria-label="Show by type" value={type} onChange={filter(setType)} className="ru-field-box">
              <option value="">Every type</option>
              {Object.entries(paperTypeName).map(([value, name]) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          {found.length === 0 && (
            <p role="status" className="mt-6 border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
              No paper matches this search.
            </p>
          )}
          {years.map((year) => (
            <section key={year} className="mt-8">
              <h2 className="mb-3 font-ru-display text-[1.375rem] leading-none tracking-[-0.02em] text-ru-navy">{year || "No year"}</h2>
              <ul className="border-x border-t border-ru-line bg-white">
                {visible
                  .filter((paper) => paper.year === year)
                  .map((paper) => (
                    <li key={paper.id} className="border-b border-ru-line">
                      <Link href={`${base}/${paper.id}`} className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-[#f7faff] sm:px-5">
                        <span className="min-w-0 flex-1 leading-snug">
                          <span className="line-clamp-2 font-semibold text-ru-navy">{paper.title}</span>
                          <span className="mt-1 line-clamp-1 text-[0.9375rem] text-ru-muted">{authorLine(paper.authors, 4)}</span>
                          <span className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.875rem] text-ru-muted">
                            {paper.state !== "approved" && <StateTag state={paper.state} />}
                            <span>{paperTypeName[paper.type]}</span>
                            {paper.ongoing && <span>Ongoing</span>}
                            {paper.venue && <span className="line-clamp-1">{paper.venue}</span>}
                          </span>
                        </span>
                        <ChevronRight aria-hidden className="size-5 shrink-0 text-[#7f8fa9] transition-transform group-hover:translate-x-1 group-hover:text-ru-navy" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          {shown < found.length && (
            <button type="button" onClick={() => setShown(shown + STEP)} className={actionClass("line", "mt-6 w-full sm:w-auto")}>
              Show {Math.min(STEP, found.length - shown)} more
            </button>
          )}
        </>
      )}
    </>
  );
}
