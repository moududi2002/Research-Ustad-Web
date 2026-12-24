"use client";

import { cn } from "@/lib/cn";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}

/** Modal built on the browser's own <dialog>, which traps focus and closes on Escape. */
export default function Dialog({ open, ...props }: DialogProps) {
  return open ? createPortal(<OpenDialog {...props} />, document.body) : null;
}

function OpenDialog({ onClose, label, className, children }: Omit<DialogProps, "open">) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        "ru-dialog ru-pop m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-[56rem] overscroll-contain bg-white text-ru-ink",
        className
      )}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ru-navy ring-1 ring-ru-line transition-colors hover:bg-ru-mist"
      >
        <X aria-hidden className="size-5" />
        <span className="sr-only">Close</span>
      </button>
      {children}
    </dialog>
  );
}
