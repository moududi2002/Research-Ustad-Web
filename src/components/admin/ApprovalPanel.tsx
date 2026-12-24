"use client";

import { setApproval } from "@/lib/admin/actions";
import type { Approval } from "@/lib/admin/types";
import { useTransition } from "react";
import StateTag from "./StateTag";
import { useToast } from "./Toaster";
import { actionClass } from "./ui";

/** An admin decides here whether visitors see a paper or post. A member only reads how it stands. */
export default function ApprovalPanel({ kind, id, state, by, admin }: { kind: "paper" | "blog"; id: string; state: Approval; by: string; admin: boolean }) {
  const [pending, start] = useTransition();
  const toast = useToast();
  const set = (next: Approval) => start(async () => toast(await setApproval(kind, id, next)));
  const one = kind === "paper" ? "paper" : "post";

  return (
    <div className="mb-5 flex flex-col gap-4 border border-ru-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
      <p className="leading-relaxed">
        <StateTag state={state} className="mr-3" />
        {admin
          ? by && `Added by ${by}.`
          : state === "approved"
            ? `Visitors can read this ${one}.`
            : state === "pending"
              ? `An admin reads it first. You can still change this ${one}.`
              : `An admin declined this ${one}. Ask the team what to change.`}
      </p>
      {admin && (
        <div className="flex shrink-0 flex-wrap gap-3">
          {state !== "approved" && (
            <button type="button" disabled={pending} onClick={() => set("approved")} className={actionClass("navy")}>
              {pending ? "Saving…" : "Approve"}
            </button>
          )}
          {state === "approved" && (
            <button type="button" disabled={pending} onClick={() => set("pending")} className={actionClass("line")}>
              {pending ? "Saving…" : "Take off the website"}
            </button>
          )}
          {kind === "blog" && state === "pending" && (
            <button type="button" disabled={pending} onClick={() => set("rejected")} className={actionClass("line")}>
              Decline
            </button>
          )}
        </div>
      )}
    </div>
  );
}
