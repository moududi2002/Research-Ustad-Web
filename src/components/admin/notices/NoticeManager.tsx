"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { deleteNotice, saveNotice } from "@/lib/admin/actions";
import type { AdminNotice, NoticeInput, NoticeKind } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { cleanNotice, formatDate, oneLine, plural } from "@/lib/format";
import { ArrowUpDown, Pencil, Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import ConfirmDialog from "../ConfirmDialog";
import { AreaField, Choice, TextField } from "../fields";
import OrderBar from "../OrderBar";
import PhotoField from "../PhotoField";
import SortableList, { inOrderOf } from "../SortableList";
import { isForeign } from "../Thumb";
import { useToast } from "../Toaster";
import { actionClass, PageTitle, Panel } from "../ui";

const names = {
  achievements: { title: "Achievements", one: "achievement" },
  conferences: { title: "International conferences", one: "conference" },
};

type Mode = { form: "new" } | { form: "edit"; item: AdminNotice } | null;

/** Achievements and conferences: a poster, a title and a text. The list and its form are side by side. */
export default function NoticeManager({ kind, items }: { kind: NoticeKind; items: AdminNotice[] }) {
  const { title, one } = names[kind];
  const [mode, setMode] = useState<Mode>(null);
  const [arranging, setArranging] = useState(false);
  const [removing, setRemoving] = useState<AdminNotice | null>(null);
  const [round, setRound] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  const open = (next: Mode) => {
    setMode(next);
    setRound((count) => count + 1);
    requestAnimationFrame(() => {
      const box = panel.current?.getBoundingClientRect();
      if (box && (box.top < 0 || box.top > window.innerHeight * 0.6)) panel.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };

  return (
    <>
      <PageTitle title={title} text={arranging ? `The first ${one} is shown largest on the website.` : `${plural(items.length, one)} on the website.`}>
        {!arranging && (
          <>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setMode(null);
                  setArranging(true);
                }}
                className={actionClass("line")}
              >
                <ArrowUpDown aria-hidden className="size-4.5" />
                Rearrange
              </button>
            )}
            <button type="button" onClick={() => open({ form: "new" })} className={actionClass("navy")}>
              <Plus aria-hidden className="size-4.5" />
              Add {one}
            </button>
          </>
        )}
      </PageTitle>

      {arranging ? (
        <Arrange kind={kind} items={items} onDone={() => setArranging(false)} />
      ) : (
        <div className={cn(mode && "grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_27rem]")}>
          {mode && (
            <div ref={panel} className="ru-pop scroll-mt-20 xl:sticky xl:top-6 xl:order-last xl:max-h-[calc(100dvh-3rem)] xl:overflow-y-auto">
              <NoticeForm
                key={round}
                kind={kind}
                item={mode.form === "edit" ? mode.item : undefined}
                focus
                onSaved={() => (mode.form === "edit" ? setMode(null) : setRound((count) => count + 1))}
                onClose={() => setMode(null)}
              />
            </div>
          )}
          {items.length === 0 ? (
            <p className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
              There is no {one} yet. The first one you add appears here and on the website.
            </p>
          ) : (
            <ul className="border-x border-t border-ru-line bg-white">
              {items.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "flex items-start gap-4 border-b border-ru-line p-4 transition-colors sm:gap-5 sm:p-5",
                    mode?.form === "edit" && mode.item.id === item.id && "bg-ru-gold-wash"
                  )}
                >
                  <Picture src={item.image} className="size-16 sm:size-20" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold leading-snug text-ru-navy">{item.title}</p>
                    {item.description && (
                      <p className="mt-1 line-clamp-2 text-[0.9375rem] leading-relaxed text-ru-muted">{oneLine(cleanNotice(item.description))}</p>
                    )}
                    <p className="mt-1.5 text-[0.875rem] text-ru-muted">Added {formatDate(item.created, "short")}</p>
                  </div>
                  <div className="flex shrink-0 max-sm:flex-col">
                    <IconButton label={`Edit ${item.title}`} title="Edit" onClick={() => open({ form: "edit", item })}>
                      <Pencil aria-hidden className="size-4.5" strokeWidth={1.75} />
                    </IconButton>
                    <IconButton label={`Delete ${item.title}`} title="Delete" onClick={() => setRemoving(item)}>
                      <Trash2 aria-hidden className="size-4.5" strokeWidth={1.75} />
                    </IconButton>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {removing && (
        <Remove
          kind={kind}
          item={removing}
          onClose={() => setRemoving(null)}
          onDone={() => {
            if (mode?.form === "edit" && mode.item.id === removing.id) setMode(null);
            setRemoving(null);
          }}
        />
      )}
    </>
  );
}

const IconButton = ({ label, title, onClick, children }: { label: string; title: string; onClick: () => void; children: ReactNode }) => (
  <button type="button" aria-label={label} title={title} onClick={onClick} className={actionClass("quiet", "size-11 p-0")}>
    {children}
  </button>
);

function Picture({ src, className }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("relative block shrink-0 overflow-hidden bg-[#e6eef8]", className)}>
      {src && !failed && <Image src={src} alt="" fill sizes="160px" unoptimized={isForeign(src)} onError={() => setFailed(true)} className="object-cover" />}
    </span>
  );
}

function Arrange({ kind, items, onDone }: { kind: NoticeKind; items: AdminNotice[]; onDone: () => void }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const order = chosen.length ? inOrderOf(items, chosen) : items;
  const ids = order.map((item) => item.id);
  return (
    <>
      <SortableList items={order} onOrder={(next) => setChosen(next.map((item) => item.id))} nameOf={(item) => item.title}>
        {(item) => (
          <span className="flex items-center gap-3.5">
            <Picture src={item.image} className="size-12" />
            <span className="line-clamp-2 min-w-0 font-semibold leading-snug text-ru-navy">{item.title}</span>
          </span>
        )}
      </SortableList>
      <OrderBar list={kind} ids={ids} changed={ids.join() !== items.map((item) => item.id).join()} onDone={onDone} />
    </>
  );
}

function NoticeForm({
  kind,
  item,
  focus,
  onSaved,
  onClose,
}: {
  kind: NoticeKind;
  item?: AdminNotice;
  focus: boolean;
  onSaved: () => void;
  onClose: () => void;
}) {
  const { one } = names[kind];
  const [input, setInput] = useState<NoticeInput>({
    title: item?.title ?? "",
    description: item?.description ?? "",
    imageUrl: item?.image ?? "",
    place: "last",
  });
  const [photoBusy, setPhotoBusy] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const first = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (focus) first.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [focus]);
  const set = (part: Partial<NoticeInput>) => setInput((old) => ({ ...old, ...part }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || photoBusy) return;
    if (!input.imageUrl) return setError("Choose a photo or poster first.");
    setError("");
    start(async () => {
      try {
        const result = await saveNotice(kind, item?.id ?? null, input);
        if (!result.ok) return setError(result.message);
        toast(result);
        onSaved();
      } catch {
        setError("The server could not be reached. Nothing was lost: check your connection and try again.");
      }
    });
  };

  return (
    <Panel className="relative">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-[1.125rem] font-bold text-ru-navy">{item ? `Edit ${one}` : `Add ${one}`}</h2>
        <button type="button" onClick={onClose} className={actionClass("quiet", "-my-2 -mr-2 size-11 p-0")}>
          <X aria-hidden className="size-5" />
          <span className="sr-only">Close form</span>
        </button>
      </div>
      <form onSubmit={submit} className="space-y-5">
        <div ref={first}>
          <TextField label="Title" required maxLength={300} value={input.title} onChange={(event) => set({ title: event.target.value })} />
        </div>
        <PhotoField
          label="Photo or poster"
          required
          shape="poster"
          value={input.imageUrl}
          onChange={(imageUrl) => set({ imageUrl })}
          onBusy={setPhotoBusy}
        />
        <AreaField label="Text" value={input.description} onChange={(event) => set({ description: event.target.value })} />
        {!item && (
          <Choice
            label="Place in the list"
            value={input.place ?? "last"}
            onChange={(place) => set({ place })}
            options={[
              { value: "last", name: "Last" },
              { value: "first", name: "First" },
            ]}
          />
        )}
        <FormMessage message={error} />
        <button type="submit" disabled={pending || photoBusy} className={actionClass("navy", "min-h-12 w-full")}>
          {photoBusy ? "Waiting for the photo…" : pending ? "Saving…" : item ? "Save changes" : `Add ${one}`}
        </button>
      </form>
    </Panel>
  );
}

function Remove({ kind, item, onClose, onDone }: { kind: NoticeKind; item: AdminNotice; onClose: () => void; onDone: () => void }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const toast = useToast();
  return (
    <ConfirmDialog
      title={`Delete this ${names[kind].one}?`}
      action="Delete"
      busyLabel="Deleting…"
      pending={pending}
      error={error}
      onClose={onClose}
      onConfirm={() =>
        start(async () => {
          const result = await deleteNotice(kind, item.id, item.title);
          if (!result.ok) return setError(result.message);
          toast(result);
          onDone();
        })
      }
    >
      <p>“{item.title}” is removed from the website. This cannot be undone.</p>
    </ConfirmDialog>
  );
}
