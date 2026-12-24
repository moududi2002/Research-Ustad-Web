import ContactForm from "@/components/ui/ContactForm";
import HeroFilm from "@/components/ui/HeroFilm";
import { contact } from "@/lib/site";

export default function Join() {
  const details = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
    { label: "Phone", value: contact.phone, href: contact.phoneHref },
    { label: "Location", value: contact.location },
  ];
  return (
    <section id="contact" className="grid lg:grid-cols-2">
      <div className="ru-dark relative overflow-hidden bg-ru-navy px-5 pb-72 pt-16 text-white sm:px-8 lg:pb-80 lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))] lg:pr-14 lg:pt-24">
        <HeroFilm
          film="plane"
          lazy
          className="ru-film inset-x-0 bottom-0 h-72 object-cover object-right [mask-image:linear-gradient(to_bottom,transparent,#000_22%)] lg:h-80"
          buttonClassName="bottom-5 lg:bottom-6"
        />
        <div className="relative">
          <h2 className="ru-h2">Join the Research Community</h2>
          <p className="ru-lead mt-5 max-w-[32rem] text-white/85">
            Connect, collaborate and contribute to meaningful research. Students,
            researchers, mentors and institutions are all welcome to write to us.
          </p>
          <dl className="mt-8 max-w-[32rem] border-t border-white/20">
            {details.map((item) => (
              <div key={item.label} className="grid grid-cols-[6.5rem_1fr] border-b border-white/20 py-3">
                <dt className="text-white/75">{item.label}</dt>
                <dd className="font-medium">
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
        </div>
      </div>
      <div className="flex items-center bg-ru-mist px-5 py-16 sm:px-8 lg:py-24 lg:pl-14 lg:pr-[max(3rem,calc((100vw-1360px)/2+3rem))]">
        <div className="w-full">
          <ContactForm />
          <p className="mt-6 text-[0.9375rem] text-ru-muted">Our team typically responds within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}
