"use client";

import { cn } from "@/lib/cn";
import { useEffect, useRef, useState } from "react";

/** Numbered list of a policy's sections; the one being read is marked. */
export default function Contents({ sections }: { sections: { id: string; name: string }[] }) {
  const [current, setCurrent] = useState("");
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id)).filter((element) => element !== null);
    let frame = 0;
    const mark = () => {
      frame = 0;
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < window.innerHeight * 0.3);
      setCurrent(passed.at(-1)?.id ?? "");
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(mark);
    };
    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  // A list taller than the window scrolls by itself: keep the marked line in sight
  useEffect(() => {
    const box = list.current?.closest("[data-contents]");
    const line = list.current?.querySelector("[aria-current]");
    if (!box || !line) return;
    const outer = box.getBoundingClientRect();
    const inner = line.getBoundingClientRect();
    if (inner.top < outer.top + 40) box.scrollTop -= outer.top + 40 - inner.top;
    else if (inner.bottom > outer.bottom - 40) box.scrollTop += inner.bottom - outer.bottom + 40;
  }, [current]);

  return (
    <ol ref={list} className="text-[0.9375rem]">
      {sections.map((section, index) => {
        const active = section.id === current;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "grid grid-cols-[1.9rem_1fr] border-l-[3px] py-1.5 pl-4 leading-snug transition-colors",
                active
                  ? "border-ru-gold font-semibold text-ru-navy"
                  : "border-ru-line text-ru-muted hover:border-ru-sky hover:text-ru-navy"
              )}
            >
              <span>{index + 1}.</span>
              {section.name}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
