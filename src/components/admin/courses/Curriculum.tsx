"use client";

import { removeCurriculum } from "@/lib/admin/actions";
import { useState, useTransition } from "react";
import ConfirmDialog from "../ConfirmDialog";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

/** The long curriculum of the old dashboard. New courses keep theirs on the workshop site only. */
export default function Curriculum({ id, text }: { id: string; text: string }) {
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <Panel className="mt-5" title="Curriculum" text="Written in the old dashboard and still shown on the course page. The workshop site has the details, so you can take it off here.">
      <p className="line-clamp-3 text-[0.9688rem] leading-relaxed text-ru-muted">{text}</p>
      <button
        type="button"
        onClick={() => {
          setError("");
          setAsking(true);
        }}
        className={actionClass("line", "mt-4")}
      >
        Remove curriculum
      </button>
      {asking && (
        <ConfirmDialog
          title="Remove the curriculum?"
          action="Remove curriculum"
          busyLabel="Removing…"
          pending={pending}
          error={error}
          onClose={() => setAsking(false)}
          onConfirm={() =>
            start(async () => {
              const result = await removeCurriculum(id);
              if (!result.ok) return setError(result.message);
              toast(result);
              setAsking(false);
            })
          }
        >
          <p>The text is deleted from this website. It cannot be brought back, so copy it first if you still need it.</p>
        </ConfirmDialog>
      )}
    </Panel>
  );
}
