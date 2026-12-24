"use client";

import Dialog from "@/components/ui/Dialog";
import { FormMessage } from "@/components/ui/FormMessage";
import { useId, useState, type ReactNode } from "react";
import { actionClass } from "./ui";

/** Asks before something that cannot be undone, or that gives away access. With `word`, that word has to be typed first. */
export default function ConfirmDialog({
  title,
  action,
  busyLabel,
  word,
  danger = true,
  pending,
  error,
  onConfirm,
  onClose,
  children,
}: {
  title: string;
  action: string;
  busyLabel: string;
  word?: string;
  danger?: boolean;
  pending: boolean;
  error?: string;
  onConfirm: () => void;
  onClose: () => void;
  children: ReactNode;
}) {
  const id = useId();
  const [typed, setTyped] = useState("");
  const ready = !word || typed.trim().toLowerCase() === word;
  return (
    <Dialog open onClose={onClose} label={title} className="max-w-[33rem]">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (ready && !pending) onConfirm();
        }}
        className="p-6 sm:p-8"
      >
        <h2 className="ru-h3 pr-12 text-ru-navy">{title}</h2>
        <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
        {word && (
          <div className="mt-5">
            <label htmlFor={id} className="text-[0.9375rem] font-semibold text-ru-navy">
              Type <span className="bg-ru-gold-wash px-1.5 py-0.5">{word}</span> to confirm
            </label>
            <input
              id={id}
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              className="ru-field-box mt-2"
            />
          </div>
        )}
        {/* Said here, because an open dialog covers the messages in the corner */}
        <FormMessage message={error} className="mt-5" />
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" autoFocus={!word} onClick={onClose} className={actionClass("line")}>
            Cancel
          </button>
          <button type="submit" disabled={!ready || pending} className={actionClass(danger ? "danger" : "navy")}>
            {pending ? busyLabel : action}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
