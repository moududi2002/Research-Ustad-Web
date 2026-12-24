import InvoiceReference from "@/components/payment/InvoiceReference";
import { ButtonLink, buttonClass, MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { contact } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Payment status", robots: { index: false } };

const steps = [
  { name: "You are back", text: "PayStation has returned you to our site." },
  { name: "We verify", text: "The transaction is checked independently with PayStation." },
  { name: "It is confirmed", text: "A payment counts as received only after that check. A cancelled or failed one is not confirmed." },
];

/** The payment gateway sends people here. The address carries the invoice number and says nothing about success. */
export default async function PaymentResultPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { invoice } = await searchParams;
  const reference = typeof invoice === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(invoice) ? invoice : "";
  return (
    <>
      <PageHeader
        film="receipt"
        crumbs={[{ name: "Payment status" }]}
        kicker="Secured with PayStation"
        title="Your payment status is being checked."
        lead="You are back from the payment gateway. Your transaction will be confirmed only after independent verification with PayStation."
      />
      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="ru-h2 text-ru-navy">What happens now</h2>
          <ol className="mt-8 space-y-8">
            {steps.map((step, index) => (
              <li key={step.name} className="flex gap-5">
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-ru-navy font-ru-display text-[1.25rem] text-ru-gold"
                >
                  {index + 1}
                </span>
                <span>
                  <span className="ru-h3 block text-ru-navy">{step.name}</span>
                  <span className="mt-1 block text-ru-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ButtonLink href="/" className="mt-10">
            Return to Research Ustad
          </ButtonLink>
        </div>
        <aside className="self-start border-t-[3px] border-ru-gold bg-ru-mist p-7 sm:p-9 lg:col-span-5">
          {reference && <InvoiceReference value={reference} />}
          <h2 className="ru-h3 text-ru-navy">Need help with this payment?</h2>
          <p className="mt-2 text-ru-muted">
            {reference
              ? "Send us the invoice reference above and we will look into it."
              : "Tell us the invoice or transaction number and we will look into it."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("gold", "hover:bg-ru-navy hover:text-white")}>
              WhatsApp us
            </a>
            <ButtonLink href="/contact" tone="outline">
              Send a message
            </ButtonLink>
          </div>
          <MoreLink href="/return-and-refund-policy" className="mt-6 text-ru-navy">
            Return & Refund Policy
          </MoreLink>
        </aside>
      </Wrap>
    </>
  );
}
