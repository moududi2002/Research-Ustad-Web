"use client";

import { deleteItem } from "@/lib/admin/actions";
import { useState, useTransition } from "react";
import ConfirmDialog from "../ConfirmDialog";
import { isLeaving } from "../leaving";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

export default function DeleteItem({ kind, id, title }: { kind: "courses" | "events"; id: string; title: string }) {
  const one = kind === "courses" ? "course" : "event";
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <Panel className="mt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <p>Deleting takes the {one} off this website. The workshop site and its registrations are not touched.</p>
        <button
          type="button"
          onClick={() => {
            setError("");
            setAsking(true);
          }}
          className={actionClass("line", "shrink-0")}
        >
          Delete {one}
        </button>
      </div>
      {asking && (
        <ConfirmDialog
          title={`Delete this ${one}?`}
          action={`Delete ${one}`}
          busyLabel="Deleting…"
          pending={pending}
          error={error}
          onClose={() => setAsking(false)}
          onConfirm={() =>
            start(async () => {
              try {
                const result = await deleteItem(kind, id, title);
                if (!result.ok) setError(result.message);
              } catch (problem) {
                if (!isLeaving(problem)) return setError("The server could not be reached. Check your connection and try again.");
                toast({ ok: true, message: `“${title}” was deleted.` });
                throw problem;
              }
            })
          }
        >
          <p>“{title}” is removed from the website. This cannot be undone.</p>
        </ConfirmDialog>
      )}
    </Panel>
  );
}
