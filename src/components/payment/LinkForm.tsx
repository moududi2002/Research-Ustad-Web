"use client";

import { createLink } from "@/lib/payment/actions";
import { taka, type LinkInput, type NewLink } from "@/lib/payment/types";
import Link from "next/link";
import { useId, useRef, useState, useTransition, type FormEvent } from "react";
import { FormMessage } from "../ui/FormMessage";
import { AreaField, Choice, TextField } from "../admin/fields";
import More from "../admin/More";
import { actionClass, Panel } from "../admin/ui";
import ShareLink from "./ShareLink";

const empty: LinkInput = { amount: "", name: "", email: "", phone: "", purpose: "", customerPaysCharge: false, address: "", items: "", emi: false };

/** Makes links one after another: the newest is shown on top, and the form below is empty again. */
export default function LinkForm({ courses }: { courses: { title: string; fee: string }[] }) {
  const [input, setInput] = useState(empty);
  const [made, setMade] = useState<NewLink[]>([]);
  const [round, setRound] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const top = useRef<HTMLDivElement>(null);
  const list = useId();
  const set = (part: Partial<LinkInput>) => {
    setError("");
    setInput((old) => ({ ...old, ...part }));
  };
  const setPurpose = (purpose: string) => {
    // A course that is picked brings its fee along
    const fee = courses.find((course) => course.title === purpose)?.fee.replace(/\D/g, "") ?? "";
    set({ purpose, ...(fee && !input.amount && { amount: fee }) });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    setError("");
    start(async () => {
      try {
        const result = await createLink(input);
        if (!result.ok) return setError(result.message);
        setMade((links) => [result.data, ...links]);
        setInput(empty);
        setRound((count) => count + 1);
        top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
      } catch {
        setError("The server could not be reached. Look under All payments first: the link may have been made.");
      }
    });
  };
  const [latest, ...earlier] = made;

  return (
    <div ref={top} className="scroll-mt-24">
      <div role="status">
        {latest && (
          <section key={latest.invoice} className="ru-pop mb-6 border border-ru-line border-t-[3px] border-t-ru-gold bg-white p-5 sm:p-7">
            <h2 className="text-[1.125rem] font-bold leading-snug text-ru-navy">
              The link for {latest.name} is ready: {taka(latest.amount)}
            </h2>
            <p className="mb-5 mt-1 text-[0.9375rem] text-ru-muted">
              Invoice{" "}
              <Link href={`/payment/dashboard/transactions/${latest.invoice}`} className="ru-link text-ru-gold-ink">
                {latest.invoice}
              </Link>
              . It counts as paid only after PayStation confirms the money.
            </p>
            <ShareLink link={latest} />
            {earlier.length > 0 && (
              <p className="mt-5 text-[0.9375rem] text-ru-muted">
                Made before this:{" "}
                {earlier.map((link, index) => (
                  <span key={link.invoice}>
                    {index > 0 && ", "}
                    <Link href={`/payment/dashboard/transactions/${link.invoice}`} className="ru-link text-ru-gold-ink">
                      {link.name}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        )}
      </div>
      <form key={round} onSubmit={submit} className="space-y-5">
        <Panel title="Payment">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_12rem_20rem]">
            <TextField
              label="What it is for"
              maxLength={200}
              list={list}
              autoComplete="off"
              className="sm:col-span-2 lg:col-span-1"
              value={input.purpose}
              onChange={(event) => setPurpose(event.target.value)}
              hint="Pick a course or type anything"
            />
            <datalist id={list}>
              {courses.map((course) => (
                <option key={course.title} value={course.title} label={course.fee} />
              ))}
            </datalist>
            <TextField
              label="Amount in BDT"
              type="number"
              required
              min={1}
              max={10_000_000}
              step={1}
              inputMode="numeric"
              value={input.amount}
              onChange={(event) => set({ amount: event.target.value })}
            />
            <Choice
              label="PayStation charge is paid by"
              value={input.customerPaysCharge ? "customer" : "us"}
              onChange={(value) => set({ customerPaysCharge: value === "customer" })}
              options={[
                { value: "us", name: "Research Ustad" },
                { value: "customer", name: "Customer" },
              ]}
            />
          </div>
        </Panel>
        <Panel title="Customer" text="PayStation asks for all three.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <TextField label="Name" required minLength={2} maxLength={150} autoComplete="off" className="sm:col-span-2 lg:col-span-1" value={input.name} onChange={(event) => set({ name: event.target.value })} />
            <TextField label="Phone" type="tel" required minLength={10} maxLength={20} autoComplete="off" placeholder="01…" value={input.phone} onChange={(event) => set({ phone: event.target.value })} />
            <TextField label="Email" type="email" required maxLength={255} autoComplete="off" value={input.email} onChange={(event) => set({ email: event.target.value })} />
          </div>
        </Panel>
        <More title="Items, address and instalments" open={false}>
          <div className="grid gap-5 lg:grid-cols-2">
            <AreaField label="Items" rows={3} maxLength={2000} className="[&_textarea]:min-h-24" value={input.items} onChange={(event) => set({ items: event.target.value })} />
            <AreaField label="Address" rows={3} maxLength={500} className="[&_textarea]:min-h-24" value={input.address} onChange={(event) => set({ address: event.target.value })} />
            <Choice
              label="Payment in instalments (EMI)"
              value={input.emi ? "yes" : "no"}
              onChange={(value) => set({ emi: value === "yes" })}
              options={[
                { value: "no", name: "Not offered" },
                { value: "yes", name: "Offered" },
              ]}
            />
          </div>
        </More>
        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
          <button type="submit" disabled={pending} className={actionClass("navy", "min-h-12 px-7")}>
            {pending ? "Asking PayStation…" : "Make payment link"}
          </button>
          <FormMessage message={error} />
        </div>
      </form>
    </div>
  );
}
