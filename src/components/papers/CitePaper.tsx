"use client";

import { cn } from "@/lib/cn";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Ready-made references with a copy button. */
export default function CitePaper({ formats }: { formats: { name: string; text: string }[] }) {
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState(false);
  const { text } = formats[current];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-ru-mist p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-semibold text-ru-navy">Cite this paper</h2>
        <div role="group" aria-label="Reference style" className="flex gap-4 text-[0.875rem]">
          {formats.map((format, index) => (
            <button
              key={format.name}
              type="button"
              aria-pressed={index === current}
              onClick={() => {
                setCurrent(index);
                setCopied(false);
              }}
              className={cn(
                "min-h-8 cursor-pointer border-b-2 font-semibold",
                index === current ? "border-ru-rose text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {format.name}
            </button>
          ))}
        </div>
      </div>
      <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap break-words font-ru-text text-[0.9375rem] leading-relaxed">
        {text}
      </pre>
      <button
        type="button"
        onClick={copy}
        className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2.5 border border-ru-navy px-4 text-[0.9375rem] font-semibold text-ru-navy transition-colors hover:bg-ru-navy hover:text-white"
      >
        {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy reference"}</span>
      </button>
    </div>
  );
}
