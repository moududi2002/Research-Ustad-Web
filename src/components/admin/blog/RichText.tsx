"use client";

import { uploadPhoto } from "@/lib/admin/actions";
import { cn } from "@/lib/cn";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, LoaderCircle, Quote, Redo2, Undo2, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { shrink } from "../shrink";
import { actionClass } from "../ui";

/** Text editor of the blog. It writes what the public page can show, so what is seen here is what visitors get. */
export default function RichText({ label, value, onChange, onBusy }: { label: string; value: string; onChange: (html: string) => void; onBusy: (busy: boolean) => void }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, defaultProtocol: "https" }, codeBlock: false }),
      Image,
      TableKit,
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": label,
        class: "ru-prose min-h-[22rem] px-5 py-5 leading-relaxed outline-none sm:px-7",
      },
    },
  });

  return (
    <div>
      <p className="text-[0.9375rem] font-semibold text-ru-navy">
        {label}
        <span className="font-normal text-ru-muted"> (required)</span>
      </p>
      <div className="mt-1.5 border border-[#7f8fa9] bg-white focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-ru-navy">
        {editor ? <Toolbar editor={editor} onBusy={onBusy} /> : <div className="h-14 border-b border-ru-line bg-ru-mist" />}
        <EditorContent editor={editor} className="min-h-[22rem]" />
      </div>
    </div>
  );
}

function Toolbar({ editor, onBusy }: { editor: Editor; onBusy: (busy: boolean) => void }) {
  const [linking, setLinking] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const on = useEditorState({
    editor,
    selector: ({ editor }) => ({
      h2: editor.isActive("heading", { level: 2 }),
      h3: editor.isActive("heading", { level: 3 }),
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      list: editor.isActive("bulletList"),
      numbers: editor.isActive("orderedList"),
      quote: editor.isActive("blockquote"),
      link: editor.isActive("link"),
      undo: editor.can().undo(),
      redo: editor.can().redo(),
    }),
  });
  const run = () => editor.chain().focus();

  const addPhoto = async (chosen: File | undefined) => {
    if (!chosen) return;
    setError("");
    setLoading(true);
    onBusy(true);
    try {
      const form = new FormData();
      form.append("file", await shrink(chosen, 1600));
      const result = await uploadPhoto(form);
      if (result.ok && result.data) run().setImage({ src: result.data }).run();
      else setError(result.message);
    } catch {
      setError("This photo could not be added. Save it as JPG or PNG and try again.");
    } finally {
      setLoading(false);
      onBusy(false);
      if (file.current) file.current.value = "";
    }
  };

  const saveLink = () => {
    const address = (linking ?? "").trim();
    const chain = run().extendMarkRange("link");
    if (!address) chain.unsetLink().run();
    else {
      const href = /^(https?:|mailto:|tel:)/i.test(address) ? address : `https://${address}`;
      // Without marked words the address itself becomes the text
      if (editor.state.selection.empty && !on.link) run().insertContent({ type: "text", text: address, marks: [{ type: "link", attrs: { href } }] }).run();
      else chain.setLink({ href }).run();
    }
    setLinking(null);
  };

  return (
    <div className="sticky top-16 z-10 border-b border-ru-line bg-ru-mist lg:top-0">
      <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap gap-0.5 p-1.5">
        <Tool icon={Heading2} name="Heading" active={on.h2} onClick={() => run().toggleHeading({ level: 2 }).run()} />
        <Tool icon={Heading3} name="Small heading" active={on.h3} onClick={() => run().toggleHeading({ level: 3 }).run()} />
        <Tool icon={Bold} name="Bold" active={on.bold} onClick={() => run().toggleBold().run()} />
        <Tool icon={Italic} name="Italic" active={on.italic} onClick={() => run().toggleItalic().run()} />
        <Tool icon={List} name="List" active={on.list} onClick={() => run().toggleBulletList().run()} />
        <Tool icon={ListOrdered} name="Numbered list" active={on.numbers} onClick={() => run().toggleOrderedList().run()} />
        <Tool icon={Quote} name="Quote" active={on.quote} onClick={() => run().toggleBlockquote().run()} />
        <Tool
          icon={Link2}
          name="Link"
          active={on.link || linking !== null}
          onClick={() => setLinking(linking === null ? (editor.getAttributes("link").href ?? "") : null)}
        />
        <Tool icon={loading ? LoaderCircle : ImagePlus} name={loading ? "Adding the photo" : "Photo"} spin={loading} disabled={loading} onClick={() => file.current?.click()} />
        <input ref={file} type="file" accept="image/*" aria-label="Photo for the text" tabIndex={-1} onChange={(event) => addPhoto(event.target.files?.[0])} className="hidden" />
        <span className="ml-auto flex gap-0.5">
          <Tool icon={Undo2} name="Undo" disabled={!on.undo} onClick={() => run().undo().run()} />
          <Tool icon={Redo2} name="Redo" disabled={!on.redo} onClick={() => run().redo().run()} />
        </span>
      </div>
      {linking !== null && (
        <div className="flex gap-2 border-t border-ru-line p-2">
          <input
            autoFocus
            aria-label="Address of the link"
            placeholder="https://"
            value={linking}
            onChange={(event) => setLinking(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                saveLink();
              } else if (event.key === "Escape") setLinking(null);
            }}
            className="ru-field-box min-h-11 min-w-0 flex-1 py-1.5"
          />
          <button type="button" onClick={saveLink} className={actionClass("navy")}>
            {on.link && !linking.trim() ? "Remove link" : "Set link"}
          </button>
        </div>
      )}
      <p role="status" className="border-t border-ru-line px-4 py-2 text-[0.9375rem] text-[#8f2a23] empty:hidden">
        {error}
      </p>
    </div>
  );
}

const Tool = ({
  icon: Icon,
  name,
  active,
  disabled,
  spin,
  onClick,
}: {
  icon: LucideIcon;
  name: string;
  active?: boolean;
  disabled?: boolean;
  spin?: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    title={name}
    aria-label={name}
    aria-pressed={active}
    disabled={disabled}
    // Keeps the words marked while the button is pressed
    onMouseDown={(event) => event.preventDefault()}
    onClick={onClick}
    className={cn(
      "grid size-11 cursor-pointer place-items-center text-ru-navy transition-colors disabled:cursor-default disabled:opacity-35",
      active ? "bg-ru-navy text-white" : "enabled:hover:bg-[#dbe7f5]"
    )}
  >
    <Icon aria-hidden className={cn("size-4.5", spin && "animate-spin")} />
  </button>
);
