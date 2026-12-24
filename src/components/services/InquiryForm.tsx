"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { buttonClass } from "@/components/ui/primitives";
import { API_URL } from "@/lib/config";
import { academicLevels, services } from "@/lib/services";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

const blank = {
  name: "",
  email: "",
  university: "",
  department: "",
  academicLevel: "",
  service: "",
  details: "",
  contactNumber: "",
  website: "", // hidden from people; only automated senders fill it in
};
const DETAILS_MIN = 20;
const DETAILS_MAX = 3000;

export default function InquiryForm() {
  const [form, setForm] = useState(blank);
  const [state, setState] = useState<{ sending?: boolean; ok?: boolean; message?: string }>({});

  // "Ask about this service" links set #inquiry-<service id>
  useEffect(() => {
    const choose = () => {
      const id = window.location.hash.replace("#inquiry-", "");
      if (services.some((service) => service.id === id)) {
        setForm((current) => ({ ...current, service: id }));
        document.getElementById("inquiry")?.scrollIntoView();
      }
    };
    choose();
    window.addEventListener("hashchange", choose);
    return () => window.removeEventListener("hashchange", choose);
  }, []);

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (state.message) setState({});
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state.sending) return;
    if (form.details.trim().length < DETAILS_MIN) {
      setState({ message: `Describe what you need in at least ${DETAILS_MIN} characters.` });
      return;
    }
    setState({ sending: true });
    try {
      const response = await fetch(`${API_URL}/contact/service-inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => null);
      if (response.status === 429) {
        setState({ message: "You have sent several inquiries in the last hour. Please try again later." });
        return;
      }
      if (!response.ok || !result?.success) throw new Error(String(response.status));
      setForm(blank);
      setState({ ok: true, message: "Inquiry sent. Our team will contact you by email." });
    } catch {
      setState({ message: "The inquiry was not sent. Try again, or write to info@researchustad.org." });
    }
  };

  const label = "block text-[0.9375rem] font-semibold text-ru-navy";
  const input = (
    name: "name" | "email" | "university" | "department" | "contactNumber",
    text: string,
    props: React.InputHTMLAttributes<HTMLInputElement>
  ) => (
    <div>
      <label htmlFor={`inquiry-${name}`} className={label}>
        {text}
      </label>
      <input id={`inquiry-${name}`} name={name} value={form[name]} onChange={change} className="ru-field-box mt-2" {...props} />
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {input("name", "Full name", { required: true, minLength: 2, maxLength: 100, autoComplete: "name" })}
        {input("email", "Email address", { required: true, type: "email", maxLength: 254, autoComplete: "email" })}
        {input("university", "University or institution", { required: true, minLength: 2, maxLength: 150, autoComplete: "organization" })}
        {input("department", "Department", { required: true, minLength: 2, maxLength: 120 })}
        <div>
          <label htmlFor="inquiry-level" className={label}>
            Academic level
          </label>
          <select id="inquiry-level" name="academicLevel" required value={form.academicLevel} onChange={change} className="ru-field-box mt-2">
            <option value="" disabled>
              Choose your level
            </option>
            {academicLevels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </div>
        {input("contactNumber", "WhatsApp or phone (optional)", { type: "tel", maxLength: 30, autoComplete: "tel" })}
      </div>
      <div>
        <label htmlFor="inquiry-service" className={label}>
          Service
        </label>
        <select id="inquiry-service" name="service" required value={form.service} onChange={change} className="ru-field-box mt-2">
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="inquiry-details" className={label}>
          What do you need help with?
        </label>
        <textarea
          id="inquiry-details"
          name="details"
          required
          rows={6}
          maxLength={DETAILS_MAX}
          aria-describedby="inquiry-details-note"
          value={form.details}
          onChange={change}
          className="ru-field-box mt-2 resize-y"
        />
        <p id="inquiry-details-note" className="mt-1.5 flex justify-between gap-6 text-[0.875rem] text-ru-muted">
          <span>Topic, progress so far, deadline and what is difficult.</span>
          <span className="shrink-0 tabular-nums">
            {form.details.length} / {DETAILS_MAX}
          </span>
        </p>
      </div>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} />
        </label>
      </div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button type="submit" disabled={state.sending} className={buttonClass("navy", "shrink-0 cursor-pointer")}>
          {state.sending ? "Sending…" : "Send inquiry"}
        </button>
        <FormMessage ok={state.ok} message={state.message} />
      </div>
    </form>
  );
}
