import InquiryForm from "@/components/services/InquiryForm";
import HeroFilm from "@/components/ui/HeroFilm";
import HoverFilm from "@/components/ui/HoverFilm";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { services } from "@/lib/services";
import { ArrowDown, Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mentorship and guidance from Research Ustad for research, theses, academic projects, lab reports and journal publication.",
  alternates: { canonical: "/services" },
};

const steps = [
  { name: "Choose a service", text: "Not sure which one fits? Pick the closest and explain in your own words." },
  { name: "Tell us what you need", text: "Your topic, your progress so far, your deadline and what is difficult." },
  { name: "Hear from us by email", text: "Our team reviews every request and replies with the next steps." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        film="pen"
        crumbs={[{ name: "Services" }]}
        title="Research & Academic Services"
        lead="Guidance for your research, thesis, academic projects and journal publications. Our mentors help you do the work well; the work stays yours."
        aside={
          <ButtonLink href="#inquiry" tone="gold">
            Send an inquiry
          </ButtonLink>
        }
      />
      <Wrap className="py-14 lg:py-20">
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}>
              {/* The whole card is the link: it opens the form with this service chosen */}
              <a href={`#inquiry-${service.id}`} className="group flex h-full flex-col bg-ru-mist">
                <span className="relative block aspect-[16/9] overflow-hidden bg-ru-navy">
                  <HoverFilm film={service.film} />
                </span>
                <span className="flex grow flex-col p-6 sm:p-8">
                  <span className="ru-title text-[1.5rem] text-ru-navy">{service.title}</span>
                  <span className="mt-3 text-ru-muted">{service.description}</span>
                  <span className="mt-6 block space-y-2.5 border-t border-ru-line pt-5">
                    {service.includes.map((item) => (
                      <span key={item} className="flex items-center gap-3 text-[0.9688rem]">
                        <Check aria-hidden className="size-4 shrink-0 text-ru-gold-ink" strokeWidth={2.5} />
                        {item}
                      </span>
                    ))}
                  </span>
                  <span className="mt-auto flex items-center gap-3 pt-7 font-semibold text-ru-navy">
                    <span className="ru-link">Ask about this service</span>
                    <ArrowDown aria-hidden className="size-4 transition-transform duration-300 ease-ru group-hover:translate-y-1" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[52rem] border-l-[3px] border-ru-gold bg-ru-mist px-6 py-5 text-[0.9688rem]">
          A zero publication fee depends on the journal and the paper. We do not guarantee journal acceptance. Paper
          access is provided only through legal open-access sources, preprints, author-shared papers or approved
          institutional access.
        </p>
      </Wrap>
      <section id="inquiry" className="grid border-t border-ru-line lg:grid-cols-[5fr_7fr]">
        <div className="ru-dark relative overflow-hidden bg-ru-navy px-5 pb-72 pt-16 text-white sm:px-8 lg:pb-[26rem] lg:pl-[max(3rem,calc((100vw-1360px)/2+3rem))] lg:pr-14 lg:pt-24">
          <HeroFilm
            film="compass"
            lazy
            className="ru-film-float inset-x-0 bottom-2 h-72 object-cover lg:h-[25rem]"
            buttonClassName="bottom-5 lg:bottom-6"
          />
          <div className="relative">
            <h2 className="ru-h2">Let&apos;s discuss your research goals.</h2>
            <ol className="mt-9 space-y-7">
              {steps.map((step, index) => (
                <li key={step.name} className="grid grid-cols-[3rem_1fr] gap-x-5">
                  <span className="grid size-12 place-items-center rounded-full border border-ru-gold font-ru-display text-[1.125rem] text-ru-gold">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{step.name}</span>
                    <span className="mt-1 block text-white/80">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="relative bg-ru-mist px-5 py-16 sm:px-8 lg:py-24 lg:pl-14 lg:pr-[max(3rem,calc((100vw-1360px)/2+3rem))]">
          <InquiryForm />
          <p className="mt-8 max-w-[44rem] text-[0.9375rem] text-ru-muted">
            No account is needed. We use your details only to review and answer your inquiry. Sending one does not
            guarantee publication or admission.
          </p>
        </div>
      </section>
    </>
  );
}
