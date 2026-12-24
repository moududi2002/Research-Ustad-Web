"use client";

import { API_URL } from "@/lib/config";
import { cn } from "@/lib/cn";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { FormMessage } from "./FormMessage";
import { buttonClass } from "./primitives";

const blank = { name: "", email: "", subject: "", message: "" };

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
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(String(response.status));
      setForm(blank);
      setState({ ok: true, message: "Message sent. We'll reply to your email address." });
    } catch {
      setState({ message: "The message was not sent. Try again, or write to info@researchustad.org." });
    }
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
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={state.sending} className={buttonClass("navy", "shrink-0 cursor-pointer")}>
          {state.sending ? "Sending…" : "Send message"}
        </button>
        <FormMessage ok={state.ok} message={state.message} />
      </div>
    </form>
  );
}
