"use client";

import Dialog from "@/components/ui/Dialog";
import { useState } from "react";

const wallets = [
  ["Arafah Islamic Wallet Education", "1.83%"],
  ["bKash Education", "2.03%"],
  ["bKash Tokenized Education", "2.03%"],
  ["CellFin Education", "1.83%"],
  ["City Touch Education", "1.83%"],
  ["GPay Education", "1.83%"],
  ["iBanking Education", "1.83%"],
  ["MCash Education", "1.84%"],
  ["Nagad Education", "1.83%"],
  ["OK Wallet Education", "1.83%"],
  ["Pathao Pay Education", "1.82%"],
  ["Pmoney Education", "1.82%"],
  ["PrimeNet Education", "1.82%"],
  ["Pubali PI Education", "1.82%"],
  ["Rocket Education", "1.83%"],
  ["ST Pay Education", "1.83%"],
  ["Tap Education", "1.83%"],
  ["TrustNet Education", "1.83%"],
  ["UCB One Education", "1.82%"],
  ["Upay Education", "1.83%"],
];
const cards = [
  ["American Express", "3.25%"],
  ["Mastercard", "2.28%"],
  ["Visa", "2.28%"],
];

function Charges({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <table className="w-full text-left text-[0.9688rem]">
      <caption className="pb-2 text-left font-semibold text-ru-navy">{title}</caption>
      <thead>
        <tr className="border-b-2 border-ru-navy text-[0.875rem] text-ru-muted">
          <th className="py-2 font-normal">Payment method</th>
          <th className="py-2 text-right font-normal">Approx. charge</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, charge]) => (
          <tr key={name} className="border-b border-ru-line">
            <td className="py-2">{name}</td>
            <td className="py-2 text-right font-semibold tabular-nums text-ru-navy">{charge}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function GatewayCharges() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cursor-pointer font-semibold text-ru-gold-ink underline underline-offset-[3px] hover:text-ru-navy"
      >
        Payment gateway charges
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Payment gateway charges" className="max-w-[46rem]">
        <div className="not-prose p-6 sm:p-10">
          <p className="pr-12 font-ru-display text-[1.6rem] leading-tight tracking-tight text-ru-navy">
            Payment gateway charges
          </p>
          <p className="mt-2 text-ru-muted">Approximate charges when paid by the customer.</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            <Charges title="Mobile wallets and banking" rows={wallets} />
            <div>
              <Charges title="Cards" rows={cards} />
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-ru-muted">
                Final charges may vary with rounding, the payment provider&apos;s rules or the merchant setup. PayStation
                shows the exact amount before you pay.
              </p>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}
