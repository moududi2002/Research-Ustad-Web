"use client";

import { statusName } from "@/lib/payment/types";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

const HOME = "/payment/dashboard/transactions";
const order = ["success", "pending", "processing", "failed", "refunded", "initiation_failed"] as const;

export default function Filters({ q, status }: { q: string; status: string }) {
  const router = useRouter();
  const [text, setText] = useState(q);
  const [, start] = useTransition();
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (words: string, state: string) => {
    window.clearTimeout(timer.current);
    const query = new URLSearchParams({ ...(words.trim() && { q: words.trim() }), ...(state && { status: state }) });
    start(() => router.replace(query.size ? `${HOME}?${query}` : HOME, { scroll: false }));
  };
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        go(text, status);
      }}
      className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_13rem]"
    >
      <label className="relative block">
        <span className="sr-only">Search payments by invoice number, email or transaction ID</span>
        <Search aria-hidden className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ru-muted" />
        <input
          type="search"
          value={text}
          onChange={(event) => {
            const words = event.target.value;
            setText(words);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => go(words, status), 400);
          }}
          placeholder="Invoice, email or transaction ID"
          className="ru-field-box pl-11"
        />
      </label>
      <select aria-label="Show by status" value={status} onChange={(event) => go(text, event.target.value)} className="ru-field-box">
        <option value="">Every status</option>
        {order.map((key) => (
          <option key={key} value={key}>
            {statusName[key]}
          </option>
        ))}
      </select>
    </form>
  );
}
