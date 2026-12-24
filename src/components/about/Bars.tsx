"use client";

import { useSeen } from "@/components/ui/useSeen";
import Link from "next/link";

/** Horizontal bars on one scale, each linking to the papers it counts. */
export default function Bars({ items }: { items: { name: string; value: number; href: string }[] }) {
  const { ref, state } = useSeen<HTMLUListElement>();
  const top = Math.max(...items.map((item) => item.value));
  return (
    <ul ref={ref} data-state={state} className="ru-bars space-y-1">
      {items.map((item, index) => (
        <li key={item.name}>
          <Link href={item.href} className="group block py-1.5">
            <span className="flex items-baseline justify-between gap-4 text-[0.9688rem]">
              <span className="ru-hoverline">{item.name}</span>
              <span className="font-semibold tabular-nums">{item.value}</span>
            </span>
            <span className="mt-1.5 block h-2.5">
              <span
                className="ru-bar block h-full rounded-r-[4px] bg-[#4f8fdc] transition-colors group-hover:bg-[#c98f27]"
                style={{ width: `${(item.value / top) * 100}%`, transitionDelay: `${index * 80}ms` }}
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
