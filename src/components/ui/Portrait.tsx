"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useState } from "react";

const initials = (name: string) =>
  name
    .replace(/\b(dr|md|mst|prof)\b\.?/gi, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

/** Member photo; falls back to initials when there is none or it fails. */
export default function Portrait({
  src,
  name,
  sizes,
  className,
}: {
  src?: string;
  name: string;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-[#dfe6ee]", className)}>
      {src && !failed ? (
        <Image
          src={src}
          alt={name}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className="object-cover object-top transition-transform duration-700 ease-ru group-hover:scale-[1.035]"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center font-ru-display text-[2rem] tracking-tight text-ru-blue"
        >
          {initials(name)}
        </span>
      )}
    </div>
  );
}
