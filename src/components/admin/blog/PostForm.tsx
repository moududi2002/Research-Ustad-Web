"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { savePost } from "@/lib/admin/actions";
import type { Category, PostInput } from "@/lib/admin/types";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import AddedNote from "../AddedNote";
import { SelectField, TextField } from "../fields";
import PhotoField from "../PhotoField";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

// The editor is only needed here, so no other page loads it
const RichText = dynamic(() => import("./RichText"), {
  ssr: false,
  loading: () => <div className="h-[27rem] border border-ru-line bg-ru-mist" />,
});

interface Lists {
  categories: Category[];
}

/** Adds posts one after another: after each one the form is empty again and the page stays. */
export function NewPost({ categories, base, today }: Lists & { base: string; today: string }) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<{ id: string; name: string }[]>([]);
  const top = useRef<HTMLDivElement>(null);
  return (
    <div ref={top} className="scroll-mt-24">
      <AddedNote added={added} one="post" href={base} />
      <PostForm
        key={round}
        initial={{ title: "", category: categories.length === 1 ? categories[0].id : "", imageUrl: "", date: today, content: "" }}
        categories={categories}
        onAdded={(post) => {
          setAdded((list) => [post, ...list]);
          setRound((count) => count + 1);
          top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
        }}
      />
    </div>
  );
}

export function PostForm({
  id,
  initial,
  categories,
  onAdded,
}: Lists & { id?: string; initial: PostInput; onAdded?: (post: { id: string; name: string }) => void }) {
  const [input, setInput] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const set = (part: Partial<PostInput>) => {
    setError("");
    setInput((old) => ({ ...old, ...part }));
  };
  const waiting = (state: boolean) => setBusy((count) => count + (state ? 1 : -1));
  const changed = input.content !== saved.content || input.title !== saved.title;

  // A long text is not lost by closing the window
  useEffect(() => {
    if (!changed) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || busy) return;
    setError("");
    start(async () => {
      try {
        const result = await savePost(id ?? null, input);
        if (!result.ok) return setError(result.message);
        toast(result);
        setSaved(input);
        if (!id) onAdded?.({ id: String(result.data ?? ""), name: input.title.trim() });
      } catch {
        setError("The server could not be reached. Nothing was lost: check your connection and try again.");
      }
    });
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <Panel title="Post">
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-[17rem_minmax(0,1fr)]">
          <PhotoField label="Cover photo" shape="poster" value={input.imageUrl} onChange={(imageUrl) => set({ imageUrl })} onBusy={waiting} />
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <TextField label="Title" required maxLength={200} className="sm:col-span-2" value={input.title} onChange={(event) => set({ title: event.target.value })} />
            <SelectField
              label="Category"
              required
              value={input.category}
              onChange={(event) => set({ category: event.target.value })}
              options={[{ value: "", name: "Choose" }, ...categories.map((item) => ({ value: item.id, name: item.name }))]}
            />
            <TextField label="Date" type="date" value={input.date} onChange={(event) => set({ date: event.target.value })} />
          </div>
        </div>
        <div className="mt-6">
          <RichText label="Text" value={initial.content} onChange={(content) => set({ content })} onBusy={waiting} />
        </div>
      </Panel>
      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending || busy > 0} className={actionClass("navy", "min-h-12 px-7")}>
          {busy > 0 ? "Waiting for the photo…" : pending ? "Saving…" : id ? "Save changes" : "Add post"}
        </button>
        <FormMessage message={error} />
      </div>
    </form>
  );
}
