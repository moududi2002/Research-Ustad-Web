"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useState } from "react";

const initials = (name: string) =>
  name
    .replace(/\b(dr|md|mst|prof|sk)\b\.?/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

/** Photos from a site that next.config.ts does not name are shown as they are, without resizing. */
export const isForeign = (src: string) => !/^https:\/\/((api|www|workshop)\.)?researchustad\.org\/|^https:\/\/(res\.cloudinary\.com|i\.ibb\.co(\.com)?|images\.unsplash\.com)\/|^http:\/\/localhost:5000\//.test(src);

/** Small photo in a list; initials when there is none. The name stands beside it, so it is not repeated. */
export default function Thumb({ src, name, className }: { src?: string; name: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("relative block size-12 shrink-0 overflow-hidden bg-ru-navy", className)}>
      {src && !failed ? (
        <Image src={src} alt="" fill sizes="96px" unoptimized={isForeign(src)} onError={() => setFailed(true)} className="bg-[#dbe6f3] object-cover object-top" />
      ) : (
        <span aria-hidden className="grid size-full place-items-center font-ru-display text-[0.9375rem] text-white">
          {initials(name) || "?"}
        </span>
      )}
    </span>
  );
}
