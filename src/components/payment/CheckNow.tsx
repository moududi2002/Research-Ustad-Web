"use client";

import { checkPayment } from "@/lib/payment/actions";
import type { CheckResult } from "@/lib/payment/types";
import { SearchCheck } from "lucide-react";
import { useState, useTransition } from "react";
import { useToast } from "../admin/Toaster";
import { actionClass } from "../admin/ui";
import CheckAnswer from "./CheckAnswer";

/** Asks PayStation about the payment on this page. */
export default function CheckNow({ invoice, text }: { invoice: string; text: string }) {
  const [answer, setAnswer] = useState<CheckResult | null>(null);
  const [pending, start] = useTransition();
  const toast = useToast();
  return (
    <div className="mb-5">
      <div className="flex flex-col gap-4 border border-ru-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="leading-relaxed">{text}</p>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            start(async () => {
              try {
                const result = await checkPayment("invoice", invoice);
                if (result.ok) setAnswer(result.data);
                else toast(result);
              } catch {
                toast({ ok: false, message: "The server could not be reached. Check your connection and try again." });
              }
            })
          }
          className={actionClass("navy", "shrink-0")}
        >
          <SearchCheck aria-hidden className="size-4.5" />
          {pending ? "Asking PayStation…" : "Check with PayStation"}
        </button>
      </div>
      <div role="status">
        {answer && (
          <div className="mt-3">
            <CheckAnswer answer={answer} showLink={false} />
          </div>
        )}
      </div>
    </div>
  );
}
