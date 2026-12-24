"use client";

import { checkPayment } from "@/lib/payment/actions";
import type { CheckResult } from "@/lib/payment/types";
import { useState, useTransition, type FormEvent } from "react";
import { Choice, TextField } from "../admin/fields";
import { actionClass, Panel } from "../admin/ui";
import { FormMessage } from "../ui/FormMessage";
import CheckAnswer from "./CheckAnswer";

type Kind = "invoice" | "transaction";

export default function CheckForm() {
  const [kind, setKind] = useState<Kind>("invoice");
  const [number, setNumber] = useState("");
  const [answer, setAnswer] = useState<CheckResult | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    setError("");
    setAnswer(null);
    start(async () => {
      try {
        const result = await checkPayment(kind, number);
        if (result.ok) setAnswer(result.data);
        else setError(result.message);
      } catch {
        setError("The server could not be reached. Check your connection and try again.");
      }
    });
  };
  return (
    <>
      <Panel>
        <form onSubmit={submit} className="grid items-end gap-5 lg:grid-cols-[21rem_minmax(0,1fr)_auto]">
          <Choice
            label="Which number do you have?"
            value={kind}
            onChange={(value) => {
              setKind(value as Kind);
              setAnswer(null);
              setError("");
            }}
            options={[
              { value: "invoice", name: "Invoice" },
              { value: "transaction", name: "Transaction ID" },
            ]}
          />
          <TextField
            label={kind === "invoice" ? "Invoice number" : "Transaction ID"}
            required
            maxLength={80}
            autoComplete="off"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
          />
          <button type="submit" disabled={pending} className={actionClass("navy", "min-h-12 px-7")}>
            {pending ? "Asking PayStation…" : "Check"}
          </button>
        </form>
        <FormMessage message={error} className="mt-5" />
      </Panel>
      <div role="status" className="mt-5">
        {answer && <CheckAnswer answer={answer} />}
      </div>
    </>
  );
}
