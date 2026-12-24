"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Film } from "./HeroFilm";

/** A linked picture that comes to life when it is pointed at or focused. */
export default function FilmTile({
  film,
  href,
  title,
  text,
  note,
}: {
  film: Film;
  href: string;
  title: string;
  text: string;
  note?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
    video.current?.play().catch(() => {});
  };
  const stop = () => video.current?.pause();

  return (
    <Link
      href={href}
      onPointerEnter={(event) => event.pointerType === "mouse" && start()}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      className="ru-dark group flex h-full flex-col bg-ru-navy text-white"
    >
      <span className="relative block aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/film/${film}.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-right" />
        {live && (
          <video
            ref={video}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover object-right"
          >
            <source src={`/film/${film}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
            <source src={`/film/${film}.mp4`} type="video/mp4" />
          </video>
        )}
      </span>
      <span className="flex grow flex-col p-6 pt-4 sm:p-7 sm:pt-4">
        <span className="flex items-center justify-between gap-4">
          <span className="ru-h3">{title}</span>
          <ArrowRight
            aria-hidden
            className="size-5 text-ru-gold transition-transform duration-300 ease-ru group-hover:translate-x-1.5"
          />
        </span>
        <span className="mb-5 mt-2 text-[0.9375rem] leading-relaxed text-white/80">{text}</span>
        {note && <span className="mt-auto text-[0.875rem] font-semibold text-ru-gold">{note}</span>}
      </span>
    </Link>
  );
}
