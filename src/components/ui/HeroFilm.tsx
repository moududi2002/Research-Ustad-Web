"use client";

import { cn } from "@/lib/cn";
import type { Film } from "@/lib/film";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NARROW = "(max-width: 1023px)";

/**
 * A silent, looping film, behind a page title or beside a section. The still is in the page from
 * the start; the film is fetched only when it is on screen, and not at all for
 * visitors who ask for less motion or are saving data. `tall` is shown on phones and tablets.
 */
export default function HeroFilm({
  film,
  tall,
  lazy = false,
  className,
  buttonClassName,
}: {
  film: Film;
  tall?: Film;
  /** For films further down the page: the still waits until it is near the screen. */
  lazy?: boolean;
  className?: string;
  buttonClassName?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<Film | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const narrow = window.matchMedia(NARROW);
    const choose = () => setSource(tall && narrow.matches ? tall : film);
    // The still is already there, so the film waits until the page itself has loaded
    let timer = 0;
    const begin = () => {
      timer = window.setTimeout(choose, 200);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    narrow.addEventListener("change", choose);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", begin);
      narrow.removeEventListener("change", choose);
    };
  }, [film, tall]);

  useEffect(() => {
    const element = video.current;
    if (!element || !box.current) return;
    // React does not write the muted attribute, and browsers only autoplay muted video
    element.muted = true;
    if (paused) {
      element.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [source, paused]);

  return (
    <>
      <div ref={box} aria-hidden className={cn("pointer-events-none absolute overflow-hidden", className)}>
        <picture className="contents [object-fit:inherit] [object-position:inherit]">
          {tall && <source media={NARROW} srcSet={`/film/${tall}.webp`} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/film/${film}.webp`}
            alt=""
            loading={lazy ? "lazy" : "eager"}
            fetchPriority={lazy ? "auto" : "high"}
            className="absolute inset-0 size-full [object-fit:inherit] [object-position:inherit]"
          />
        </picture>
        {source && (
          <video
            key={source}
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            className="absolute inset-0 size-full [object-fit:inherit] [object-position:inherit]"
          >
            <source src={`/film/${source}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
            <source src={`/film/${source}.mp4`} type="video/mp4" />
          </video>
        )}
      </div>
      {source && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className={cn(
            "absolute bottom-4 left-5 z-10 lg:bottom-2 grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 bg-ru-navy/60 text-white transition-colors hover:border-white hover:bg-ru-navy sm:left-8 lg:left-12",
            buttonClassName
          )}
        >
          {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          <span className="sr-only">{paused ? "Play background animation" : "Pause background animation"}</span>
        </button>
      )}
    </>
  );
}
