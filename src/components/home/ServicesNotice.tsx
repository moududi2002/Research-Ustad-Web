"use client";

import { services } from "@/lib/services";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/primitives";

const SESSION_KEY = "ru-services-notice";
const DISPLAY_MS = 30_000;

/** Shown once per browser session on the homepage; closes itself after 30 s. */
export default function ServicesNotice() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "shown") return;
    } catch {
      // Storage can be blocked; the notice can still be shown.
    }
    // Marked as shown when it opens, so React's double-run in development is harmless.
    const open = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "shown");
      } catch {}
      if (!dialog.current?.open) dialog.current?.showModal();
    }, 900);
    const close = window.setTimeout(() => dialog.current?.close(), 900 + DISPLAY_MS);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-labelledby="services-notice-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="ru-dialog m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-[58rem] bg-white text-ru-ink"
    >
      <div className="grid md:grid-cols-[5fr_6fr]">
        <div className="ru-dark relative flex flex-col overflow-hidden bg-ru-navy p-7 pb-44 text-white sm:p-10 sm:pb-52">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/pen.webp" alt="" className="ru-film pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full object-cover object-right sm:h-56" />
          <div className="relative">
            <h2 id="services-notice-title" className="font-ru-display text-[clamp(1.6rem,1.3rem+1.2vw,2.15rem)] leading-tight tracking-[-0.025em]">
              <span className="block">Your Research.</span>
              <span className="block">Our Support.</span>
            </h2>
            <p className="mt-5 text-white/80">
              From thesis writing and research papers to journal publishing, lab
              reports, and academic projects, get the right guidance at every step
              of your research journey.
            </p>
          </div>
          <Link href="/services" onClick={close} className={buttonClass("gold", "relative mt-8 w-full sm:w-fit")}>
            Explore our services
          </Link>
        </div>
        <div className="hidden p-7 sm:p-10 md:block">
          <p className="pr-12 font-semibold text-ru-navy">What we offer</p>
          <ul className="mt-3">
            {services.map((service) => (
              <li key={service.id} className="border-b border-ru-line py-2.5 text-[0.9375rem] leading-snug last:border-b-0">
                {service.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={close}
        className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ru-navy transition-colors hover:bg-ru-mist"
      >
        <X aria-hidden className="size-5" />
        <span className="sr-only">Close</span>
      </button>
      <div className="h-1 bg-ru-line">
        <div className="ru-countdown h-full origin-left bg-ru-gold" />
      </div>
      <p className="sr-only">This message closes by itself after 30 seconds.</p>
    </dialog>
  );
}
