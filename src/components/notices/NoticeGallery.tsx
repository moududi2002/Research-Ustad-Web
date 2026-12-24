"use client";

import Dialog from "@/components/ui/Dialog";
import Poster from "@/components/ui/Poster";
import { buttonClass, EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { oneLine } from "@/lib/format";
import type { Notice } from "@/lib/types";
import Image from "next/image";
import { useEffect, useState } from "react";

const STEP = 12;

/**
 * Posters that open large with their full text. "grid" leads with the newest
 * one and sets the rest in columns; "rows" suits a short list, one per row.
 */
export default function NoticeGallery({
  items,
  empty,
  layout = "grid",
}: {
  items: Notice[];
  empty: string;
  layout?: "grid" | "rows";
}) {
  const [shown, setShown] = useState(STEP);
  const [open, setOpen] = useState<Notice | null>(null);

  // /achievements#title-of-the-notice opens that notice, so each one can be shared
  useEffect(() => {
    const follow = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const item = slug && items.find((notice) => notice.slug === slug);
      if (item) setOpen(item);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [items]);

  const show = (item: Notice | null) => {
    setOpen(item);
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", `${pathname}${search}${item ? `#${item.slug}` : ""}`);
  };

  if (items.length === 0) return <EmptyNote title={empty} />;

  const wide = layout === "rows" ? items : items.slice(0, 1);
  const rest = layout === "rows" ? [] : items.slice(1);

  return (
    <>
      <ul className="space-y-6">
        {wide.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => show(item)}
              className="group grid w-full cursor-pointer border-t-[3px] border-ru-gold bg-ru-mist text-left lg:grid-cols-12"
            >
              <Poster
                src={item.image}
                alt=""
                sizes="(max-width: 1024px) 92vw, 640px"
                className={cn(
                  "aspect-square bg-[#dbe6f3] sm:aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[32rem] [&_img]:p-4 sm:[&_img]:p-8",
                  index % 2 === 1 && "lg:order-last"
                )}
              />
              <span className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-14">
                <span className="ru-title text-ru-navy">
                  <span className="ru-hoverline">{item.title}</span>
                </span>
                {item.description && (
                  <span className="mt-5 whitespace-pre-line leading-relaxed text-ru-muted line-clamp-[8]">{item.description}</span>
                )}
                <span className="ru-link mt-6 self-start font-semibold text-ru-gold-ink">Read more</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="mt-16 grid gap-x-8 gap-y-14 empty:hidden sm:grid-cols-2 lg:grid-cols-3">
        {rest.slice(0, shown).map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => show(item)} className="group block w-full cursor-pointer text-left">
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
                <span className="mt-2 text-[0.9688rem] leading-relaxed text-ru-muted line-clamp-3">{oneLine(item.description)}</span>
              )}
              <span className="mt-3 block text-[0.9375rem] font-semibold text-ru-gold-ink">Read more</span>
            </button>
          </li>
        ))}
      </ul>
      {shown < rest.length && (
        <button type="button" onClick={() => setShown(shown + STEP)} className={buttonClass("outline", "mt-14 w-full cursor-pointer sm:w-auto")}>
          Show {Math.min(STEP, rest.length - shown)} more
        </button>
      )}

      <Dialog open={open !== null} onClose={() => show(null)} label={open?.title ?? ""} className="max-w-[68rem]">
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
