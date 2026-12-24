"use client";

import { cn } from "@/lib/cn";
import { X } from "lucide-react";
import { useId, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

interface Labelled {
  label: string;
  hint?: ReactNode;
  className?: string;
}

const Label = ({ id, label, required }: { id: string; label: string; required?: boolean }) => (
  <label htmlFor={id} className="block text-[0.9375rem] font-semibold text-ru-navy">
    {label}
    {required && <span className="font-normal text-ru-muted"> (required)</span>}
  </label>
);

const Hint = ({ id, children }: { id: string; children: ReactNode }) => (
  <p id={id} className="mt-1.5 text-[0.875rem] leading-snug text-ru-muted">
    {children}
  </p>
);

export function TextField({ label, hint, className, end, ...props }: Labelled & { end?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <Label id={id} label={label} required={props.required} />
      <div className="mt-1.5 flex gap-2">
        <input id={id} aria-describedby={hint ? `${id}-hint` : undefined} className="ru-field-box min-w-0 flex-1" {...props} />
        {end}
      </div>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </div>
  );
}

export function AreaField({ label, hint, className, ...props }: Labelled & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <Label id={id} label={label} required={props.required} />
      <textarea
        id={id}
        rows={6}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="ru-field-box mt-1.5 block field-sizing-content min-h-36 max-h-[34rem] leading-relaxed"
        {...props}
      />
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </div>
  );
}

export function SelectField({
  label,
  hint,
  className,
  options,
  ...props
}: Labelled & { options: { value: string; name: string }[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div className={className}>
      <Label id={id} label={label} required={props.required} />
      <select id={id} aria-describedby={hint ? `${id}-hint` : undefined} className="ru-field-box mt-1.5" {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        ))}
      </select>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </div>
  );
}

/** Two or three choices that fit beside each other. */
export function Choice({
  label,
  value,
  onChange,
  options,
  hint,
  className,
}: Labelled & { value: string; onChange: (value: string) => void; options: { value: string; name: string }[] }) {
  const id = useId();
  return (
    <fieldset className={className} aria-describedby={hint ? `${id}-hint` : undefined}>
      <legend className="text-[0.9375rem] font-semibold text-ru-navy">{label}</legend>
      <div className="mt-1.5 flex border border-[#7f8fa9] bg-white">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-[2.875rem] flex-1 cursor-pointer items-center justify-center px-3 text-center text-[0.9375rem] font-semibold leading-tight transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ru-gold-ink",
              value === option.value ? "bg-ru-navy text-white" : "text-ru-navy hover:bg-ru-mist"
            )}
          >
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.name}
          </label>
        ))}
      </div>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </fieldset>
  );
}

/** Several short entries. Enter or a comma adds one; a pasted list is split. */
export function TagField({
  label,
  hint,
  className,
  value,
  onChange,
  placeholder,
  byLine = false,
}: Labelled & {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  /** For entries that contain commas themselves, such as awards. */
  byLine?: boolean;
}) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const add = (text: string) => {
    const known = new Set(value.map((item) => item.toLowerCase()));
    const fresh = text
      .split(byLine ? /\n+/ : /[\n,;]+/)
      .map((item) => item.trim())
      .filter((item) => item && !known.has(item.toLowerCase()) && known.add(item.toLowerCase()));
    if (fresh.length) onChange([...value, ...fresh]);
    setDraft("");
  };
  return (
    <div className={className}>
      <Label id={id} label={label} />
      <div className="mt-1.5 flex min-h-12 flex-wrap gap-1.5 border border-[#7f8fa9] bg-white p-1.5 focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-ru-navy">
        {value.map((item) => (
          <span key={item} className="flex max-w-full items-center bg-[#e4edf8] pl-3 text-[0.9375rem] text-ru-navy">
            <span className="min-w-0 break-words py-1">{item}</span>
            <button
              type="button"
              onClick={() => onChange(value.filter((other) => other !== item))}
              className="grid size-8 shrink-0 cursor-pointer place-items-center self-stretch hover:bg-[#c9daee]"
            >
              <X aria-hidden className="size-3.5" />
              <span className="sr-only">Remove {item}</span>
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          aria-describedby={hint ? `${id}-hint` : undefined}
          placeholder={value.length ? "" : placeholder}
          onChange={(event) => (!byLine && /[,;]/.test(event.target.value) ? add(event.target.value) : setDraft(event.target.value))}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              add(draft);
            } else if (event.key === "Backspace" && !draft && value.length) {
              onChange(value.slice(0, -1));
            }
          }}
          onPaste={(event) => {
            const text = event.clipboardData.getData("text");
            if (byLine ? !text.includes("\n") : !/[\n,;]/.test(text)) return;
            event.preventDefault();
            add(draft + text);
          }}
          onBlur={() => draft.trim() && add(draft)}
          className="min-h-9 min-w-[9rem] flex-1 bg-transparent px-2 text-base outline-none placeholder:text-[#64718a]"
        />
      </div>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </div>
  );
}
