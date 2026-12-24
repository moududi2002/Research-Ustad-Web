"use client";

import { taka } from "@/lib/payment/types";
import { Check, Copy, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "../admin/Toaster";
import { actionClass } from "../admin/ui";

export interface Shared {
  url: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  amount: number;
}

/** The number as WhatsApp wants it: 01712 345678 and +880 1712-345678 both become 8801712345678. */
const whatsapp = (phone: string) => {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  return /^01\d{9}$/.test(digits) ? `88${digits}` : digits;
};

/** Sends a payment link to the customer, in whichever way is at hand. */
export default function ShareLink({ link }: { link: Shared }) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const words = `Hello ${link.name}, this is your payment link from Research Ustad${link.purpose ? ` for ${link.purpose}` : ""} (${taka(link.amount)}): ${link.url}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({ ok: false, message: "This browser does not allow copying. Mark the link and copy it by hand." });
    }
  };
  return (
    <div>
      <p className="break-all border border-ru-line bg-ru-mist px-4 py-3 text-[0.9375rem] text-ru-navy select-all">{link.url}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        <button type="button" onClick={copy} className={actionClass("navy")}>
          {copied ? <Check aria-hidden className="size-4.5" /> : <Copy aria-hidden className="size-4.5" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
        </button>
        <a href={`https://wa.me/${whatsapp(link.phone)}?text=${encodeURIComponent(words)}`} target="_blank" rel="noopener noreferrer" className={actionClass("line")}>
          <MessageCircle aria-hidden className="size-4.5" />
          WhatsApp
        </a>
        <a href={`mailto:${link.email}?subject=${encodeURIComponent("Your payment link from Research Ustad")}&body=${encodeURIComponent(words)}`} className={actionClass("line")}>
          <Mail aria-hidden className="size-4.5" />
          Email
        </a>
        <a href={link.url} target="_blank" rel="noopener noreferrer" className={actionClass("line")}>
          <ExternalLink aria-hidden className="size-4.5" />
          Open
        </a>
      </div>
    </div>
  );
}
