"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { deleteCategory, saveCategory } from "@/lib/admin/actions";
import type { Category } from "@/lib/admin/types";
import { plural } from "@/lib/format";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import ConfirmDialog from "../ConfirmDialog";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

/** The kinds that the public list of courses can be filtered by. */
export default function Categories({ items }: { items: Category[] }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [removing, setRemoving] = useState<Category | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();

  return (
    <Panel className="mt-8" title="Categories" text="Visitors can show one category at a time.">
      <ul className="border-t border-ru-line">
        {items.map((item) => (
          <li key={item.id} className="flex min-h-14 items-center gap-3 border-b border-ru-line py-1.5">
            {editing === item.id ? (
              <NameForm label="Name of the category" initial={item.name} action="Save" id={item.id} onDone={() => setEditing(null)} />
            ) : (
              <>
                <p className="min-w-0 flex-1">
                  <span className="inline-block font-semibold text-ru-navy first-letter:uppercase">{item.name}</span>
                  <span className="ml-3 text-[0.9375rem] text-ru-muted">{plural(item.courses, "course")}</span>
                </p>
                <button type="button" title="Rename" onClick={() => setEditing(item.id)} className={actionClass("quiet", "size-11 p-0")}>
                  <Pencil aria-hidden className="size-4.5" strokeWidth={1.75} />
                  <span className="sr-only">Rename {item.name}</span>
                </button>
                <button
                  type="button"
                  title="Delete"
                  onClick={() => {
                    setError("");
                    setRemoving(item);
                  }}
                  className={actionClass("quiet", "size-11 p-0")}
                >
                  <Trash2 aria-hidden className="size-4.5" strokeWidth={1.75} />
                  <span className="sr-only">Delete {item.name}</span>
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <NameForm label="New category" initial="" action="Add" id={null} />
      </div>
      {removing && (
        <ConfirmDialog
          title={`Delete “${removing.name}”?`}
          action="Delete category"
          busyLabel="Deleting…"
          pending={pending}
          error={error}
          onClose={() => setRemoving(null)}
          onConfirm={() =>
            start(async () => {
              const result = await deleteCategory(removing.id, removing.name);
              if (!result.ok) return setError(result.message);
              toast(result);
              setRemoving(null);
            })
          }
        >
          <p>{removing.courses ? `${plural(removing.courses, "course")} will be without a category. The courses themselves stay.` : "No course uses it."}</p>
        </ConfirmDialog>
      )}
    </Panel>
  );
}

function NameForm({ id, label, initial, action, onDone }: { id: string | null; label: string; initial: string; action: string; onDone?: () => void }) {
  const [name, setName] = useState(initial);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <form
      className="w-full py-1"
      onSubmit={(event) => {
        event.preventDefault();
        if (!name.trim() || pending) return;
        setError("");
        start(async () => {
          const result = await saveCategory(id, name);
          if (!result.ok) return setError(result.message);
          toast(result);
          if (!id) setName("");
          onDone?.();
        });
      }}
    >
      <div className="flex flex-wrap gap-2.5">
        <input
          aria-label={label}
          placeholder={label}
          autoFocus={!!id}
          required
          maxLength={50}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="ru-field-box min-w-0 max-w-sm flex-1"
        />
        <button type="submit" disabled={pending} className={actionClass(id ? "navy" : "line", "min-h-12")}>
          {!id && <Plus aria-hidden className="size-4.5" />}
          {pending ? "Saving…" : action}
        </button>
        {onDone && (
          <button type="button" onClick={onDone} className={actionClass("quiet", "min-h-12")}>
            Cancel
          </button>
        )}
      </div>
      <FormMessage message={error} className="mt-3" />
    </form>
  );
}
