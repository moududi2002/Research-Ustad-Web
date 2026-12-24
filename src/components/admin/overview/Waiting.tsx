"use client";

import { setApproval } from "@/lib/admin/actions";
import type { Waiting as Entry } from "@/lib/admin/types";
import { plural } from "@/lib/format";
import { Check, ChevronDown, ExternalLink, Pencil } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useToast } from "../Toaster";
import { actionClass } from "../ui";

const STEP = 5;

/** Papers and posts that members sent in. They can be read and approved here. */
export default function Waiting({ entries }: { entries: Entry[] }) {
  const [shown, setShown] = useState(STEP);
  if (entries.length === 0) {
    return (
      <p className="flex items-center gap-3 text-ru-muted">
        <Check aria-hidden className="size-5 text-[#2f6f5b]" strokeWidth={2.25} />
        Nothing is waiting. New papers and posts from members appear here.
      </p>
    );
  }
  return (
    <>
      <ul className="-mt-2">
        {entries.slice(0, shown).map((entry) => (
          <Row key={entry.id} entry={entry} />
        ))}
      </ul>
      {shown < entries.length && (
        <button type="button" onClick={() => setShown(shown + 10)} className={actionClass("line", "mt-5")}>
          Show {Math.min(10, entries.length - shown)} more
        </button>
      )}
      <p className="sr-only">{plural(entries.length, "entry", "entries")}</p>
    </>
  );
}

function Row({ entry }: { entry: Entry }) {
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <li className="border-b border-ru-line last:border-b-0">
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
          <ChevronDown aria-hidden className="mt-1 size-4.5 shrink-0 text-ru-muted transition-transform duration-300 group-open:rotate-180" />
          <span className="min-w-0 leading-snug">
            <span className="line-clamp-2 font-semibold text-ru-navy group-open:line-clamp-none">{entry.title}</span>
            <span className="mt-0.5 block text-[0.9375rem] text-ru-muted">
              {entry.kind === "paper" ? "Paper" : "Blog post"}
              {entry.by && ` from ${entry.by}`}
              {entry.about && ` (${entry.about})`}
            </span>
          </span>
        </summary>
        <div className="pb-5 pl-7.5">
          <p className="max-w-[70ch] whitespace-pre-line text-[0.9688rem] leading-relaxed">{entry.text || "No text was added."}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={pending}
              onClick={() => start(async () => toast(await setApproval(entry.kind, entry.id, "approved")))}
              className={actionClass("navy")}
            >
              <Check aria-hidden className="size-4.5" />
              {pending ? "Approving…" : "Approve"}
            </button>
            <Link href={`/admin/dashboard/${entry.kind === "paper" ? "papers" : "blog"}/${entry.id}`} className={actionClass("line")}>
              <Pencil aria-hidden className="size-4.5" />
              Edit first
            </Link>
            {entry.link && (
              <a href={entry.link} target="_blank" rel="noopener noreferrer" className={actionClass("line")}>
                <ExternalLink aria-hidden className="size-4.5" />
                Open the paper
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </details>
    </li>
  );
}
