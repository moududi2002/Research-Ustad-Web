"use client";

import { uploadPhoto } from "@/lib/admin/actions";
import { cn } from "@/lib/cn";
import { ImageUp, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

/** Bytes that pass through any upload limit between the browser and the backend. */
const LIMIT = 700_000;

/** Phone photos are many megabytes; the site shows them at most 1600 pixels wide. */
async function shrink(file: File, side: number): Promise<File> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  let scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
  for (let attempt = 0; attempt < 6; attempt++) {
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) break;
    context.imageSmoothingQuality = "high";
    // JPEG, the format for browsers that cannot write WebP, has no transparency
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.88, 0.78]) {
      let blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", quality));
      if (blob?.type !== "image/webp") blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
      if (blob && blob.size <= LIMIT) {
        bitmap.close();
        return new File([blob], blob.type === "image/webp" ? "photo.webp" : "photo.jpg", { type: blob.type });
      }
    }
    scale *= 0.8;
  }
  throw new Error("too large");
}

/** Photo picker: click, drop or paste. The photo is made smaller here and uploaded at once. */
export default function PhotoField({
  label,
  hint,
  value,
  onChange,
  onBusy,
  shape = "portrait",
  required,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (address: string) => void;
  /** Lets the form wait with saving until the photo has arrived. */
  onBusy?: (busy: boolean) => void;
  shape?: "portrait" | "poster";
  required?: boolean;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  const take = async (file: File | undefined | null) => {
    if (!file || busy) return;
    setError("");
    if (!/^image\//.test(file.type)) return setError("This is not a photo. Choose a JPG, PNG or WebP file.");
    setBusy(true);
    onBusy?.(true);
    try {
      let small: File;
      try {
        small = await shrink(file, shape === "portrait" ? 1200 : 1600);
      } catch {
        setError("This photo could not be read. Save it as JPG or PNG and try again.");
        return;
      }
      setPreview(URL.createObjectURL(small));
      const form = new FormData();
      form.append("file", small);
      const result = await uploadPhoto(form);
      if (result.ok && result.data) onChange(result.data);
      else {
        setPreview("");
        setError(result.message);
      }
    } catch {
      setPreview("");
      setError("The photo could not be uploaded. Check your connection and try again.");
    } finally {
      setBusy(false);
      onBusy?.(false);
      if (input.current) input.current.value = "";
    }
  };

  const shown = preview || value;
  return (
    <div>
      <span className="block text-[0.9375rem] font-semibold text-ru-navy">
        {label}
        {required && <span className="font-normal text-ru-muted"> (required)</span>}
      </span>
      <label
        htmlFor={id}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          take(event.dataTransfer.files[0]);
        }}
        className={cn(
          "group relative mt-1.5 block cursor-pointer overflow-hidden border border-dashed border-[#7f8fa9] bg-ru-mist transition-colors hover:border-ru-navy hover:bg-[#e9f1fa] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ru-gold-ink",
          shape === "portrait" ? "aspect-[4/5]" : "aspect-[16/9]",
          over && "border-solid border-ru-gold-ink bg-ru-gold-wash"
        )}
      >
        <input
          ref={input}
          id={id}
          type="file"
          accept="image/*"
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(event) => take(event.target.files?.[0])}
          className="sr-only"
        />
        {shown ? (
          <>
            {/* A preview of a file on this computer, or a photo already on the server */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shown}
              alt=""
              className={cn("absolute inset-0 size-full", shape === "portrait" ? "object-cover object-top" : "object-contain p-2")}
            />
            <span className="absolute inset-x-0 bottom-0 flex min-h-11 items-center justify-center gap-2 bg-ru-navy/90 px-3 text-[0.9375rem] font-semibold text-white">
              {busy ? <LoaderCircle aria-hidden className="size-4.5 animate-spin" /> : <ImageUp aria-hidden className="size-4.5" />}
              {busy ? "Uploading…" : "Change photo"}
            </span>
          </>
        ) : (
          <span className="absolute inset-0 grid place-content-center justify-items-center gap-2 px-4 text-center text-ru-navy">
            {busy ? <LoaderCircle aria-hidden className="size-7 animate-spin" /> : <ImageUp aria-hidden className="size-7" strokeWidth={1.5} />}
            <span className="text-[0.9375rem] font-semibold">{busy ? "Uploading…" : "Choose a photo"}</span>
            {!busy && <span className="text-[0.875rem] text-ru-muted max-sm:hidden">or drop it here</span>}
          </span>
        )}
      </label>
      <p role="status" className="mt-2 text-[0.875rem] leading-snug text-[#8f2a23] empty:hidden">
        {error}
      </p>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.875rem] leading-snug text-ru-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
