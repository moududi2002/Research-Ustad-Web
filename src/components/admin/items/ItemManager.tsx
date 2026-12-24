"use client";

import type { AdminItem } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import { ArrowUpDown, ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import OrderBar from "../OrderBar";
import Picture from "../Picture";
import SortableList, { inOrderOf } from "../SortableList";
import { actionClass, PageTitle } from "../ui";

const names = {
  courses: { title: "Courses and workshops", one: "course", arrange: "Courses that can be joined are always shown before closed ones." },
  events: { title: "Events", one: "event", arrange: "Coming events are always shown before past ones." },
};

/** The list of courses or events: open one to edit it, or put them in another order. */
export default function ItemManager({ kind, items, children }: { kind: keyof typeof names; items: AdminItem[]; children?: ReactNode }) {
  const { title, one, arrange } = names[kind];
  const [arranging, setArranging] = useState(false);
  const base = `/admin/dashboard/${kind}`;

  return (
    <>
      <PageTitle title={title} text={arranging ? arrange : `${plural(items.length, one)} on the website.`}>
        {!arranging && (
          <>
            {items.length > 1 && (
              <button type="button" onClick={() => setArranging(true)} className={actionClass("line")}>
                <ArrowUpDown aria-hidden className="size-4.5" />
                Rearrange
              </button>
            )}
            <Link href={`${base}/new`} className={actionClass("navy")}>
              <Plus aria-hidden className="size-4.5" />
              Add {one}
            </Link>
          </>
        )}
      </PageTitle>
      {arranging ? (
        <Arrange kind={kind} items={items} onDone={() => setArranging(false)} />
      ) : (
        <>
          {items.length === 0 ? (
            <p className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
              There is no {one} yet. The first one you add appears here and on the website.
            </p>
          ) : (
            <ul className="border-x border-t border-ru-line bg-white">
              {items.map((item) => (
                <li key={item.id} className="border-b border-ru-line">
                  <Link href={`${base}/${item.id}`} className="group flex items-center gap-4 p-4 transition-colors hover:bg-[#f7faff] sm:gap-6 sm:p-5">
                    <Picture src={item.image} className="size-16 sm:h-20 sm:w-28" />
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="block font-semibold text-ru-navy">{item.title}</span>
                      <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[0.9375rem] text-ru-muted">
                        <span className={cn("font-semibold", item.active ? "text-[#225444]" : "text-ru-muted")}>{item.state}</span>
                        {item.facts.map((fact) => (
                          <span key={fact}>{fact}</span>
                        ))}
                      </span>
                    </span>
                    <ChevronRight aria-hidden className="size-5 shrink-0 text-[#7f8fa9] transition-transform group-hover:translate-x-1 group-hover:text-ru-navy" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {children}
        </>
      )}
    </>
  );
}

function Arrange({ kind, items, onDone }: { kind: keyof typeof names; items: AdminItem[]; onDone: () => void }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const order = chosen.length ? inOrderOf(items, chosen) : items;
  const ids = order.map((item) => item.id);
  return (
    <>
      <SortableList items={order} onOrder={(next) => setChosen(next.map((item) => item.id))} nameOf={(item) => item.title}>
        {(item) => (
          <span className="flex items-center gap-3.5">
            <Picture src={item.image} className="size-12" />
            <span className="min-w-0 leading-snug">
              <span className="line-clamp-2 font-semibold text-ru-navy">{item.title}</span>
              <span className="text-[0.875rem] text-ru-muted">{item.state}</span>
            </span>
          </span>
        )}
      </SortableList>
      <OrderBar list={kind} ids={ids} changed={ids.join() !== items.map((item) => item.id).join()} onDone={onDone} />
    </>
  );
}
