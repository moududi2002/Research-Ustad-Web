"use client";

import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/format";
import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { actionClass } from "../admin/ui";

/** Asks for new figures every 30 seconds while the page is being looked at. */
export default function Refresher({ at }: { at: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") start(() => router.refresh());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [router]);
  return (
    <button type="button" onClick={() => start(() => router.refresh())} disabled={pending} title={`Updated at ${formatTime(at)}. It updates by itself every 30 seconds.`} className={actionClass("line", "disabled:opacity-100")}>
      <RefreshCw aria-hidden className={cn("size-4.5", pending && "animate-spin")} />
      Refresh
    </button>
  );
}
