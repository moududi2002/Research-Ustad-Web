"use client";

import Dialog from "@/components/ui/Dialog";
import Poster from "@/components/ui/Poster";
import { buttonClass, EmptyNote } from "@/components/ui/primitives";
import type { Notice } from "@/lib/types";
import Image from "next/image";
import { useState } from "react";

const STEP = 12;

/** Posters in a grid; opening one shows it large with its full text. */
export default function NoticeGallery({ items, empty }: { items: Notice[]; empty: string }) {
  const [shown, setShown] = useState(STEP);
  const [open, setOpen] = useState<Notice | null>(null);

  if (items.length === 0) return <EmptyNote title={empty} />;

  return (
    <>
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, shown).map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setOpen(item)} className="group block w-full cursor-pointer text-left">
              <Poster
                src={item.image}
                alt=""
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 410px"
                className="aspect-square"
              />
              <span className="mt-5 block text-[1.0938rem] font-semibold leading-snug text-ru-navy">
                <span className="ru-hoverline">{item.title}</span>
              </span>
              {item.description && (
                <span className="mt-2 text-[0.9688rem] leading-relaxed text-ru-muted line-clamp-3">{item.description}</span>
              )}
              <span className="mt-3 block text-[0.9375rem] font-semibold text-ru-gold-ink">Read more</span>
            </button>
          </li>
        ))}
      </ul>
      {shown < items.length && (
        <button type="button" onClick={() => setShown(shown + STEP)} className={buttonClass("outline", "mt-14 w-full cursor-pointer sm:w-auto")}>
          Show {Math.min(STEP, items.length - shown)} more
        </button>
      )}

      <Dialog open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? ""} className="max-w-[68rem]">
        {open && (
          <div className={open.image ? "grid lg:grid-cols-[1.15fr_1fr]" : ""}>
            {open.image && (
              <div className="bg-[#e6eef8] p-3 sm:p-5">
                <Image
                  src={open.image}
                  alt={`Poster: ${open.title}`}
                  width={1200}
                  height={1200}
                  sizes="(max-width: 1024px) 92vw, 600px"
                  className="mx-auto h-auto max-h-[78dvh] w-auto max-w-full object-contain"
                />
              </div>
            )}
            <div className="p-6 sm:p-9">
              <h2 className="ru-h3 pr-12 text-ru-navy">{open.title}</h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed">{open.description}</p>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
