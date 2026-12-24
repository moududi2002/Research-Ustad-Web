"use client";

import { cn } from "@/lib/cn";
import { useEffect, useRef, useState } from "react";
import { isCentred, type Film } from "@/lib/film";

/** A still that plays as a film while the link, button or [data-film-host] around it is pointed at or focused. */
export default function HoverFilm({
  film,
  sizes = "640px",
  className,
}: {
  film: Film;
  /** Width the whole picture is drawn at; it is about two and a half times the height of the tile. */
  sizes?: string;
  className?: string;
}) {
  const image = useRef<HTMLImageElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = image.current?.closest("a, button, [data-film-host]");
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      setLive(true);
      video.current?.play().catch(() => {});
    };
    const enter = (event: Event) => (event as PointerEvent).pointerType === "mouse" && start();
    const stop = () => video.current?.pause();
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", stop);
    host.addEventListener("focus", start);
    host.addEventListener("blur", stop);
    return () => {
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", stop);
      host.removeEventListener("focus", start);
      host.removeEventListener("blur", stop);
    };
  }, []);

  const fit = cn("absolute inset-0 size-full object-cover", !isCentred(film) && "object-right", className);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={image}
        src={`/film/${film}.webp`}
        srcSet={`/film/${film}-640.webp 640w, /film/${film}.webp ${isCentred(film) ? 960 : 1600}w`}
        sizes={sizes}
        alt=""
        loading="lazy"
        className={fit}
      />
      {live && (
        <video ref={video} autoPlay muted loop playsInline aria-hidden tabIndex={-1} className={fit}>
          <source src={`/film/${film}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
          <source src={`/film/${film}.mp4`} type="video/mp4" />
        </video>
      )}
    </>
  );
}
