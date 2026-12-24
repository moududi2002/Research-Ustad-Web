"use client";

import { cn } from "@/lib/cn";
import { ArrowUpToLine, GripVertical } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

/** `items` in the order of `ids`. Entries that arrived meanwhile keep their place after the others. */
export function inOrderOf<T extends { id: string }>(items: T[], ids: string[]): T[] {
  const place = new Map(ids.map((id, index) => [id, index]));
  return [...items].sort((a, b) => (place.get(a.id) ?? ids.length) - (place.get(b.id) ?? ids.length));
}

interface Drag {
  id: string;
  from: number;
  to: number;
  /** How far the row has been moved, in pixels. */
  offset: number;
  /** The row has been let go and slides into its place. */
  settling?: boolean;
}

/**
 * A list that is arranged by dragging the handle, with the arrow keys on the
 * handle, or by typing a new position. It only reports the new order; the page
 * around it decides when to save.
 */
export default function SortableList<T extends { id: string }>({
  items,
  onOrder,
  nameOf,
  short,
  children,
}: {
  items: T[];
  onOrder: (items: T[]) => void;
  nameOf: (item: T) => string;
  /** For a short list with much in each row: phones go without the button to the top. */
  short?: boolean;
  children: (item: T) => ReactNode;
}) {
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [said, setSaid] = useState("");
  /** Middle and height of every row when the drag began, and the pointer's place in the document. */
  const start = useRef({ y: 0, boxes: [] as { middle: number; height: number }[] });
  const pointer = useRef(0);
  const frame = useRef(0);
  const settle = useRef(0);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(settle.current);
    },
    []
  );

  const move = (from: number, to: number) => {
    const place = Math.max(0, Math.min(items.length - 1, to));
    if (place === from) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(place, 0, item);
    onOrder(next);
    setSaid(`${nameOf(item)} is now number ${place + 1} of ${items.length}.`);
  };

  const follow = () => {
    setDrag((current) => {
      if (!current || current.settling) return current;
      const { y, boxes } = start.current;
      const offset = pointer.current + window.scrollY - y;
      const middle = boxes[current.from].middle + offset;
      let to = current.from;
      boxes.forEach((box, index) => {
        if (index < current.from && middle < box.middle) to--;
        if (index > current.from && middle > box.middle) to++;
      });
      return { ...current, offset, to };
    });
  };

  const down = (event: PointerEvent<HTMLButtonElement>, item: T, index: number) => {
    if (event.button !== 0 || drag || !list.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = {
      y: event.clientY + window.scrollY,
      boxes: [...list.current.children].map((row) => {
        const box = row.getBoundingClientRect();
        return { middle: box.top + window.scrollY + box.height / 2, height: box.height };
      }),
    };
    pointer.current = event.clientY;
    setDrag({ id: item.id, from: index, to: index, offset: 0 });
    // Near the edge of the window the page scrolls along
    const scroll = () => {
      const edge = 110;
      const below = pointer.current - (window.innerHeight - edge);
      const above = edge - pointer.current;
      const speed = below > 0 ? Math.min(below, edge) / 6 : above > 0 ? -Math.min(above, edge) / 6 : 0;
      if (speed) {
        window.scrollBy({ top: speed, behavior: "instant" });
        follow();
      }
      frame.current = requestAnimationFrame(scroll);
    };
    frame.current = requestAnimationFrame(scroll);
  };

  const up = (cancelled: boolean) => {
    cancelAnimationFrame(frame.current);
    if (!drag || drag.settling) return;
    const { from } = drag;
    const to = cancelled ? from : drag.to;
    const { boxes } = start.current;
    const between = to > from ? boxes.slice(from + 1, to + 1) : boxes.slice(to, from);
    const offset = between.reduce((sum, box) => sum + box.height, 0) * (to > from ? 1 : -1);
    setDrag({ ...drag, to, offset, settling: true });
    settle.current = window.setTimeout(() => {
      setDrag(null);
      move(from, to);
    }, 170);
  };

  const key = (event: KeyboardEvent, index: number) => {
    const to = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: items.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    move(index, to);
    // The row keeps the focus, but may have left the window
    const handle = event.currentTarget;
    requestAnimationFrame(() => handle.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  const shiftOf = (index: number) => {
    if (!drag || index === drag.from) return 0;
    const height = start.current.boxes[drag.from].height;
    if (index > drag.from && index <= drag.to) return -height;
    if (index < drag.from && index >= drag.to) return height;
    return 0;
  };

  return (
    <>
      <ol ref={list} className={cn("border-t border-ru-line", drag && "select-none")}>
        {items.map((item, index) => {
          const held = drag?.id === item.id;
          const shift = held ? drag.offset : shiftOf(index);
          return (
            <li
              key={item.id}
              style={shift ? { transform: `translate3d(0, ${shift}px, 0)` } : undefined}
              className={cn(
                "relative flex items-center gap-1.5 border-b border-ru-line bg-white py-2 pr-2 sm:gap-3",
                drag && (!held || drag.settling) && "transition-transform duration-[170ms] ease-ru",
                held && "z-10 shadow-[0_14px_34px_-14px_rgb(7_31_68/0.55)] outline outline-1 outline-ru-gold"
              )}
            >
              <button
                type="button"
                onPointerDown={(event) => down(event, item, index)}
                onPointerMove={(event) => {
                  if (!drag) return;
                  pointer.current = event.clientY;
                  follow();
                }}
                onPointerUp={() => up(false)}
                onPointerCancel={() => up(true)}
                onKeyDown={(event) => key(event, index)}
                className={cn(
                  "grid h-12 w-9 shrink-0 touch-none place-items-center text-ru-muted hover:text-ru-navy sm:w-11",
                  drag ? "cursor-grabbing" : "cursor-grab"
                )}
              >
                <GripVertical aria-hidden className="size-5" />
                <span className="sr-only">Move {nameOf(item)}: drag, or use the arrow keys</span>
              </button>
              <Position key={`${item.id}-${index}`} index={index} name={nameOf(item)} total={items.length} onMove={(to) => move(index, to)} />
              <div className="min-w-0 flex-1">{children(item)}</div>
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(index, 0)}
                title="Move to the top"
                className={cn("grid size-11 shrink-0 cursor-pointer place-items-center text-ru-navy hover:bg-ru-mist disabled:invisible", short && "max-sm:hidden")}
              >
                <ArrowUpToLine aria-hidden className="size-4.5" />
                <span className="sr-only">Move {nameOf(item)} to the top</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p role="status" className="sr-only">
        {said}
      </p>
    </>
  );
}

/** The number of a row; typing another number moves the row there. */
function Position({ index, name, total, onMove }: { index: number; name: string; total: number; onMove: (to: number) => void }) {
  const [text, setText] = useState(String(index + 1));
  const apply = () => {
    const wanted = Number.parseInt(text, 10);
    if (Number.isFinite(wanted) && wanted >= 1 && wanted !== index + 1) onMove(wanted - 1);
    else setText(String(index + 1));
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      aria-label={`Position of ${name}, from 1 to ${total}`}
      value={text}
      onFocus={(event) => event.target.select()}
      onChange={(event) => setText(event.target.value.replace(/\D/g, "").slice(0, 4))}
      onBlur={apply}
      onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
      className="h-10 w-11 shrink-0 border border-ru-line bg-white text-center text-[0.9375rem] font-semibold tabular-nums text-ru-navy hover:border-[#7f8fa9] focus:border-ru-navy focus:outline-none"
    />
  );
}
