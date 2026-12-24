"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Horizontally scrolling row with previous/next buttons. It never moves by itself. */
export default function Rail({
  label,
  heading,
  children,
}: {
  label: string;
  heading: ReactNode;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const element = track.current;
    if (!element) return;
    setEdges({
      start: element.scrollLeft < 8,
      end: element.scrollLeft + element.clientWidth > element.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const move = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: "smooth" });

  const arrow =
    "grid size-12 cursor-pointer place-items-center rounded-full border border-ru-navy text-ru-navy transition-colors hover:bg-ru-navy hover:text-white disabled:cursor-default disabled:border-ru-line disabled:bg-transparent disabled:text-[#9aa3b5]";

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        {heading}
        {!(edges.start && edges.end) && (
          <div className="hidden gap-2.5 sm:flex">
            <button type="button" disabled={edges.start} onClick={() => move(-1)} className={arrow}>
              <ArrowLeft aria-hidden className="size-5" />
              <span className="sr-only">Previous {label}</span>
            </button>
            <button type="button" disabled={edges.end} onClick={() => move(1)} className={arrow}>
              <ArrowRight aria-hidden className="size-5" />
              <span className="sr-only">Next {label}</span>
            </button>
          </div>
        )}
      </div>
      <ul
        ref={track}
        onScroll={measure}
        tabIndex={0}
        aria-label={label}
        className="ru-rail -mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:scroll-px-0 sm:gap-7 sm:px-0"
      >
        {children}
      </ul>
    </div>
  );
}
