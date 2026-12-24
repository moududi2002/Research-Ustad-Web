"use client";

import { cn } from "@/lib/cn";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const COLUMNS = 6;
const ROWS = 7;
const tones = ["bg-ru-navy", "bg-ru-blue", "bg-ru-navy", "bg-ru-gold", "bg-ru-navy", "bg-ru-sky", "bg-ru-blue"];

/**
 * Covers a picture with sheets of paper that fly off once it comes into view, like the sheets in the films.
 * The sheets are only added when the picture is still below the window, so it is never hidden from anyone.
 */
export default function PaperReveal({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"plain" | "covered" | "open">("plain");

  useEffect(() => {
    const element = box.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    setState("covered");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("open");
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className={cn("relative overflow-hidden", className)}>
      {children}
      {state !== "plain" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 grid [perspective:900px]"
          style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
        >
          {Array.from({ length: COLUMNS * ROWS }, (_, index) => {
            const column = index % COLUMNS;
            const row = Math.floor(index / COLUMNS);
            return (
              <span
                key={index}
                className={cn("ru-cover-sheet -m-px", tones[(index * 5 + row) % tones.length], state === "open" && "ru-cover-sheet-off")}
                style={{ "--wait": `${(column + (ROWS - row)) * 70 + ((index * 37) % 90)}ms` } as CSSProperties}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
