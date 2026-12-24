"use client";

import { actionClass } from "@/components/admin/ui";
import { useEffect } from "react";

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="border border-ru-line bg-white p-7 sm:p-10">
      <h1 className="ru-h3 text-ru-navy">This page could not be shown.</h1>
      <p className="mt-2 text-ru-muted">Nothing you saved is lost. Try again; if it keeps happening, reload the page.</p>
      <button type="button" onClick={reset} className={actionClass("navy", "mt-6")}>
        Try again
      </button>
    </div>
  );
}
