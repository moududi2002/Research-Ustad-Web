"use client";

import { useSeen } from "@/components/ui/useSeen";
import { useState } from "react";

export interface GrowthPoint {
  year: number;
  added: number;
  total: number;
}

/** Running total of published papers, year by year. Point at a year (or tap it) to read it. */
export default function GrowthChart({ points }: { points: GrowthPoint[] }) {
  const { ref, state } = useSeen<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const last = points[points.length - 1];
  const step = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000].find((size) => last.total / size <= 4) ?? 2000;
  const top = Math.ceil(last.total / step) * step;
  const ticks = Array.from({ length: top / step + 1 }, (_, index) => index * step);
  const x = (index: number) => (index / (points.length - 1)) * 100;
  const y = (value: number) => 100 - (value / top) * 100;
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index)} ${y(point.total)}`).join("");
  const shown = active ?? points.length - 1;
  const current = points[shown];

  return (
    <figure className="relative">
      <div ref={ref} data-state={state} aria-hidden className="ru-growth relative ml-9 mr-3 mt-14 h-[15rem] sm:h-[18rem]">
        {ticks.map((tick) => (
          <div key={tick} className="absolute inset-x-0 border-t border-white/12" style={{ top: `${y(tick)}%` }}>
            <span className="absolute -left-9 w-7 -translate-y-1/2 text-right text-[0.8125rem] tabular-nums text-white/70">
              {tick}
            </span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="ru-growth-plot absolute inset-0 size-full overflow-visible">
          <path d={`${line}L100 100L0 100Z`} fill="#c98f27" fillOpacity="0.12" />
          <path
            d={line}
            fill="none"
            stroke="#c98f27"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="absolute inset-y-0 w-px bg-white/45" style={{ left: `${x(shown)}%` }} />
        <div
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c98f27] ring-2 ring-ru-navy-deep"
          style={{ left: `${x(shown)}%`, top: `${y(current.total)}%` }}
        />
        <p
          className="absolute -top-12 text-[0.9375rem] text-white/80 max-sm:inset-x-0! max-sm:text-[0.875rem] sm:whitespace-nowrap"
          style={
            shown > (points.length - 1) / 2 ? { right: `${100 - x(shown)}%`, textAlign: "right" } : { left: `${x(shown)}%` }
          }
        >
          <strong className="font-semibold text-white">{current.total} papers</strong> by {current.year}, {current.added}{" "}
          that year
        </p>
        <div className="absolute inset-y-0 -inset-x-3 flex" onPointerLeave={() => setActive(null)}>
          {points.map((point, index) => (
            <span key={point.year} className="h-full flex-1" onPointerEnter={() => setActive(index)} onPointerDown={() => setActive(index)} />
          ))}
        </div>
      </div>
      <div aria-hidden className="relative ml-9 mr-3 mt-3 h-5 text-[0.8125rem] tabular-nums text-white/70">
        {points.map((point, index) => (
          <span key={point.year} className="absolute -translate-x-1/2" style={{ left: `${x(index)}%` }}>
            <span className="max-sm:hidden">{point.year}</span>
            <span className="sm:hidden">’{String(point.year).slice(2)}</span>
          </span>
        ))}
      </div>
      <div className="sr-only">
      <table>
        <caption>Published papers, running total by year</caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Published that year</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.year}>
              <th scope="row">{point.year}</th>
              <td>{point.added}</td>
              <td>{point.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
