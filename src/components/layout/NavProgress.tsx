"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** A thin gold line under the top edge while the next page is on its way. Quick pages never show it. */
export default function NavProgress() {
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    window.clearTimeout(timer.current);
    setBusy(false);
  }, [pathname]);

  useEffect(() => {
    const start = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
      if (link.pathname === window.location.pathname) return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setBusy(true);
        // Never left standing if the visitor stops the navigation
        timer.current = window.setTimeout(() => setBusy(false), 12_000);
      }, 160);
    };
    document.addEventListener("click", start);
    return () => {
      document.removeEventListener("click", start);
      window.clearTimeout(timer.current);
    };
  }, []);

  return busy ? <div aria-hidden className="ru-nav-progress fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-ru-gold" /> : null;
}
