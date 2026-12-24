"use client";

import { sendMessage } from "@/lib/actions";
import { cn } from "@/lib/cn";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { FormMessage } from "./FormMessage";
import { buttonClass } from "./primitives";

// `website` is hidden from people; only automated senders fill it in
const blank = { name: "", email: "", subject: "", message: "", website: "" };
const failed = "The message was not sent. Check your connection and try again.";

export default function ContactForm({ className }: { className?: string }) {
  const [form, setForm] = useState(blank);
  const [state, setState] = useState<{ sending?: boolean; ok?: boolean; message?: string }>({});

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (state.message) setState({});
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state.sending) return;
    setState({ sending: true });
    const result = await sendMessage(form).catch(() => ({ ok: false, message: failed }));
    if (result.ok) setForm(blank);
    setState(result);
  };

  const label = "block text-[0.9375rem] font-semibold text-ru-navy";

  return (
    <form onSubmit={submit} className={cn("space-y-7", className)}>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Your name
          </label>
          <input id="contact-name" name="name" autoComplete="name" required value={form.name} onChange={change} className="ru-field" />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={change}
            className="ru-field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className={label}>
          Subject
        </label>
        <input id="contact-subject" name="subject" required value={form.subject} onChange={change} className="ru-field" />
      </div>
      <div>
        <label htmlFor="contact-message" className={label}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={change}
          className="ru-field resize-y"
        />
      </div>
      <div aria-hidden className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} />
      </div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={state.sending} className={buttonClass("navy", "shrink-0 cursor-pointer")}>
          {state.sending ? "Sending…" : "Send message"}
        </button>
        <FormMessage ok={state.ok} message={state.message} />
      </div>
    </form>
  );
}
