"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function InvoiceReference({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard not allowed: the number stays on the page to be selected by hand
    }
  };
  return (
    <div className="mb-8 border-b border-ru-line pb-8">
      <p className="text-[0.9375rem] text-ru-muted">Invoice reference</p>
      <p className="mt-1 break-all text-[1.25rem] font-semibold text-ru-navy">{value}</p>
      <button
        type="button"
        onClick={copy}
        className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.9375rem] font-semibold text-ru-navy hover:text-ru-gold-ink"
      >
        {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy reference"}</span>
      </button>
    </div>
  );
}
