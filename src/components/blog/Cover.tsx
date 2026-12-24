"use client";

import Image from "next/image";
import { useState } from "react";

/** The article's own image at its own proportions; nothing at all if it cannot be loaded. */
export default function Cover({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={src}
      alt=""
      width={1600}
      height={900}
      priority
      sizes="(max-width: 1100px) 92vw, 992px"
      onError={() => setFailed(true)}
      className="mx-auto -mt-4 mb-14 h-auto w-full max-w-[62rem] bg-[#e6eef8]"
    />
  );
}
