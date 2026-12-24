"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import { useState } from "react";

/**
 * Uploaded posters carry text up to their edges, so they are shown whole
 * on a plain ground instead of being cropped.
 */
export default function Poster({
  src,
  alt,
  sizes,
  className,
}: {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-[#e6eef8]", className)}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className="object-contain p-3 transition-transform duration-700 ease-ru group-hover:scale-[1.025]"
        />
      ) : (
        <Image
          src="/brand/emblem.png"
          alt=""
          width={72}
          height={72}
          className="absolute inset-0 m-auto opacity-35"
        />
      )}
    </div>
  );
}
