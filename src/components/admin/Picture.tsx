"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useState } from "react";
import { isForeign } from "./Thumb";

/** Small poster in a list. */
export default function Picture({ src, className }: { src: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn("relative block shrink-0 overflow-hidden bg-[#e6eef8]", className)}>
      {src && !failed ? (
        <Image src={src} alt="" fill sizes="160px" unoptimized={isForeign(src)} onError={() => setFailed(true)} className="object-cover" />
      ) : (
        <Image src="/brand/emblem.png" alt="" width={48} height={48} className="absolute inset-0 m-auto h-1/2 w-auto opacity-30" />
      )}
    </span>
  );
}
