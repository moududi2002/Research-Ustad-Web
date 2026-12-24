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
    <section id="contact" className="py-20 lg:py-32">
      <Wrap className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="ru-h2 text-ru-navy">Join the Research Community</h2>
          <p className="ru-lead mt-6 max-w-[30rem] text-ru-muted">
            Connect, collaborate and contribute to meaningful research. Students,
            researchers, mentors and institutions are all welcome to write to us.
          </p>
          <dl className="mt-10 border-t border-ru-line">
            {details.map((item) => (
              <div key={item.label} className="grid grid-cols-[7rem_1fr] border-b border-ru-line py-3.5">
                <dt className="text-ru-muted">{item.label}</dt>
                <dd className="font-medium text-ru-navy">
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
          <p className="mt-6 text-[0.9375rem] text-ru-muted">Our team typically responds within 24 hours.</p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm className="border-t-[3px] border-ru-gold bg-ru-mist p-6 sm:p-10" />
        </div>
      </Wrap>
    </section>
  );
}
