const parts = [
  { name: "Fee for attended classes", amount: 1000, bar: "bg-ru-gold", key: "bg-ru-gold" },
  { name: "Non-refundable gateway charges", amount: 100, bar: "bg-ru-muted", key: "bg-ru-muted" },
  { name: "Illustrative refundable amount", amount: 3900, bar: "bg-ru-navy", key: "bg-ru-navy" },
];
const total = 5000;
const taka = (amount: number) => `BDT ${amount.toLocaleString("en-US")}`;

/** The worked example of the refund policy: one bar for the fee, divided the way a refund divides it. */
export default function RefundExample() {
  return (
    <figure className="my-7 border-t-[3px] border-ru-gold bg-ru-mist p-6 sm:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-semibold text-ru-navy">Total course fee paid</span>
        <span className="font-ru-display text-[1.6rem] tracking-tight text-ru-navy">{taka(total)}</span>
      </figcaption>
      <div aria-hidden className="mt-4 flex h-12 gap-[2px]">
        {parts.map((part) => (
          <span key={part.name} className={part.bar} style={{ flex: `${part.amount} 0 0%` }} />
        ))}
      </div>
      <dl className="mt-5">
        {parts.map((part) => (
          <div key={part.name} className="flex items-center gap-3 border-b border-ru-line py-3 last:border-0 last:pb-0">
            <dt className="flex grow items-center gap-3">
              <span aria-hidden className={`size-3.5 shrink-0 ${part.key}`} />
              {part.name}
            </dt>
            <dd className="shrink-0 font-semibold tabular-nums text-ru-navy">{taka(part.amount)}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
