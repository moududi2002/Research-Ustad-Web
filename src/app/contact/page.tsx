import { Facebook, LinkedIn, WhatsApp, YouTube } from "@/components/ui/BrandIcons";
import ContactForm from "@/components/ui/ContactForm";
import HeroFilm from "@/components/ui/HeroFilm";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { contact } from "@/lib/site";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Research Ustad about research, mentorship, courses or collaboration.",
  alternates: { canonical: "/contact" },
};

const ways = [
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: WhatsApp, label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
  { icon: Phone, label: "Phone", value: contact.phone, href: contact.phoneHref },
  { icon: MapPin, label: "Location", value: contact.location },
];

const socials = [
  { icon: Facebook, href: contact.facebook, label: "Facebook" },
  { icon: LinkedIn, href: contact.linkedin, label: "LinkedIn" },
  { icon: YouTube, href: contact.youtube, label: "YouTube" },
].filter((item) => item.href);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        film="plane"
        crumbs={[{ name: "Contact" }]}
        title="Contact"
        lead="Questions about our research, mentorship, courses or a possible collaboration? Write to us."
      />

      <Wrap className="py-14 lg:py-20">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ways.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ru-navy text-ru-gold">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.9375rem] text-ru-muted">{label}</span>
                  <span className="mt-0.5 block break-words font-semibold text-ru-navy xl:text-[0.9375rem]">
                    <span className={href && "ru-hoverline"}>{value}</span>
                  </span>
                </span>
              </>
            );
            const box = "flex h-full items-center gap-4 border-t-[3px] border-ru-gold bg-ru-mist p-5 sm:p-6 xl:px-5";
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className={`group ${box}`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={box}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="ru-h2 text-ru-navy">Send us a message</h2>
            <p className="mt-4 text-ru-muted">Our team typically responds within 24 hours.</p>
            <ContactForm className="mt-10" />
          </div>
          <aside className="ru-dark relative overflow-hidden bg-ru-navy p-7 pb-64 text-white sm:p-10 sm:pb-80 lg:col-span-5">
            <HeroFilm
              film="compass"
              lazy
              className="ru-film-float inset-x-0 bottom-0 h-64 object-cover sm:h-80"
              buttonClassName="bottom-4 left-4 sm:left-4 lg:bottom-4 lg:left-4"
            />
            <div className="relative">
              <h2 className="ru-title">Asking about a specific service?</h2>
              <p className="mt-4 text-white/85">
                The service inquiry form asks the right questions from the start, so you get a faster answer.
              </p>
              <ButtonLink href="/services#inquiry" tone="gold" className="mt-7">
                Open the inquiry form
              </ButtonLink>
              <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/20 pt-6">
                {socials.map(({ icon: Icon, href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2.5 font-medium hover:text-ru-gold"
                    >
                      <Icon className="size-[1.125rem]" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Wrap>
    </>
  );
}
