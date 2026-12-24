"use client";

import { Check, TriangleAlert, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Toast {
  id: number;
  ok: boolean;
  message: string;
}

const Context = createContext<(result: { ok: boolean; message: string }) => void>(() => {});

/** Shows the outcome of an action in the corner, without leaving the page. */
export const useToast = () => useContext(Context);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const next = useRef(1);
  const show = useCallback(({ ok, message }: { ok: boolean; message: string }) => {
    setToasts((list) => [...list.slice(-2), { id: next.current++, ok, message }]);
  }, []);
  const close = useCallback((id: number) => setToasts((list) => list.filter((toast) => toast.id !== id)), []);

  return (
    <Context.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[80] flex flex-col items-end gap-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[25rem]"
      >
        {toasts.map((toast) => (
          <Card key={toast.id} toast={toast} onClose={close} />
        ))}
      </div>
    </Context.Provider>
  );
}

function Card({ toast, onClose }: { toast: Toast; onClose: (id: number) => void }) {
  const [held, setHeld] = useState(false);
  // An error stays until it is read and closed
  useEffect(() => {
    if (!toast.ok || held) return;
    const timer = window.setTimeout(() => onClose(toast.id), 5000);
    return () => window.clearTimeout(timer);
  }, [toast, held, onClose]);

  return (
    <div
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      className={cn(
        "ru-toast ru-dark pointer-events-auto flex w-full items-start gap-3 py-3.5 pl-4 pr-2 text-[0.9375rem] leading-snug text-white shadow-[0_18px_40px_-16px_rgb(7_31_68/0.6)]",
        toast.ok ? "bg-ru-navy" : "bg-[#8f2a23]"
      )}
    >
      {toast.ok ? (
        <Check aria-hidden className="mt-0.5 size-4.5 shrink-0 text-ru-gold" strokeWidth={2.5} />
      ) : (
        <TriangleAlert aria-hidden className="mt-0.5 size-4.5 shrink-0" />
      )}
      <p className="min-w-0 flex-1 break-words">{toast.message}</p>
      <button type="button" onClick={() => onClose(toast.id)} className="-my-1.5 grid size-9 shrink-0 cursor-pointer place-items-center hover:bg-white/15">
        <X aria-hidden className="size-4" />
        <span className="sr-only">Close message</span>
      </button>
    </div>
  );
}
