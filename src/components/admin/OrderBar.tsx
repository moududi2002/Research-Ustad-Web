"use client";

import { saveOrder } from "@/lib/admin/actions";
import type { OrderedList } from "@/lib/admin/types";
import { useEffect, useTransition } from "react";
import { useToast } from "./Toaster";
import { actionClass } from "./ui";

/** Stays at the lower edge while a list is being arranged, until the order is saved or left as it was. */
export default function OrderBar({
  list,
  ids,
  changed,
  onDone,
}: {
  list: OrderedList;
  ids: string[];
  changed: boolean;
  /** Called after saving, and when the change is dropped. */
  onDone: () => void;
}) {
  const [pending, start] = useTransition();
  const toast = useToast();

  useEffect(() => {
    if (!changed) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);

  return (
    <div className="sticky bottom-0 z-20 -mx-5 mt-6 flex flex-wrap items-center gap-3 border-t border-ru-line bg-white/95 px-5 py-3.5 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      <p className="mr-auto text-[0.9375rem] text-ru-muted">{changed ? "The new order is not saved yet." : "Drag a row, or type its number."}</p>
      <button type="button" disabled={pending} onClick={onDone} className={actionClass("line")}>
        {changed ? "Discard" : "Done"}
      </button>
      {changed && (
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const result = await saveOrder(list, ids);
              toast(result);
              if (result.ok) onDone();
            })
          }
          className={actionClass("navy")}
        >
          {pending ? "Saving…" : "Save order"}
        </button>
      )}
    </div>
  );
}
