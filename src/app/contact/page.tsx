import ContactForm from "@/components/ui/ContactForm";
import { FactList, PageHeader, Wrap } from "@/components/ui/primitives";
import { contact } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Research Ustad about research, mentorship, courses or collaboration.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const link = (href: string, text: string) => (
    <a href={href} className="ru-link" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
      {text}
    </a>
  );
  return (
    <>
      <PageHeader
        film="plane"
        crumbs={[{ name: "Contact" }]}
        title="Contact"
        lead="Questions about our research, mentorship, courses or a possible collaboration? Write to us."
      />
      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 className="ru-h2 text-ru-navy">Send us a message</h2>
          <ContactForm className="mt-10" />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="ru-h3 mb-5 text-ru-navy">Other ways to reach us</h2>
          <FactList
            items={[
              { label: "Email", value: link(`mailto:${contact.email}`, contact.email) },
              { label: "WhatsApp", value: link(contact.whatsappHref, contact.whatsapp) },
              { label: "Phone", value: link(contact.phoneHref, contact.phone) },
              { label: "Location", value: contact.location },
            ]}
          />
          <p className="mt-6 text-ru-muted">Our team typically responds within 24 hours.</p>
          <p className="mt-4 text-ru-muted">
            Asking about a specific service? The{" "}
            <a href="/services#inquiry" className="ru-link font-semibold text-ru-navy">
              service inquiry form
            </a>{" "}
            gets you a faster answer.
          </p>
        </aside>
      </Wrap>
    </>
  );
}
