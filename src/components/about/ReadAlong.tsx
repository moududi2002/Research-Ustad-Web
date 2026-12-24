"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Text that brightens in reading order as the page is scrolled past it. It is fully
 * bright from the start without JavaScript and for visitors who ask for less motion.
 */
export default function ReadAlong({ children }: { children: ReactNode }) {
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = text.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const box = element.parentElement!.getBoundingClientRect();
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.38;
      const share = (start - box.top) / (start - end + box.height * 0.5);
      element.style.setProperty("--read", `${Math.min(1, Math.max(0, share)) * 106}%`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={text} className="ru-read-along">
      {children}
    </span>
  );
}
