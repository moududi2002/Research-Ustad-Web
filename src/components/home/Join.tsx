import { contact } from "@/lib/site";
import { Wrap } from "@/components/ui/primitives";
import ContactForm from "@/components/ui/ContactForm";

export default function Join() {
  const details = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
    { label: "Phone", value: contact.phone, href: contact.phoneHref },
    { label: "Location", value: contact.location },
  ];
  return (
    <section id="contact" className="ru-dark bg-ru-navy py-20 text-white lg:py-32">
      <Wrap className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="ru-h2">Join the Research Community</h2>
          <p className="ru-lead mt-6 max-w-[30rem] text-white/80">
            Connect, collaborate and contribute to meaningful research. Students,
            researchers, mentors and institutions are all welcome to write to us.
          </p>
          <dl className="mt-10 border-t border-white/25">
            {details.map((item) => (
              <div key={item.label} className="grid grid-cols-[7rem_1fr] border-b border-white/25 py-3.5">
                <dt className="text-white/70">{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className="ru-hoverline break-words"
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.9375rem] text-white/70">Our team typically responds within 24 hours.</p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm className="bg-white p-6 text-ru-ink sm:p-10" />
        </div>
      </Wrap>
    </section>
  );
}
