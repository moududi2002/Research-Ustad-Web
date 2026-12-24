import InquiryForm from "@/components/services/InquiryForm";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { services } from "@/lib/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mentorship and guidance from Research Ustad for research, theses, academic projects, lab reports and journal publication.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services" }]}
        title="Research & Academic Services"
        lead="Guidance for your research, thesis, academic projects and journal publications. Our mentors help you do the work well; the work stays yours."
        aside={
          <div className="lg:text-right">
            <ButtonLink href="#inquiry" tone="light">
              Send an inquiry
            </ButtonLink>
          </div>
        }
      />
      <Wrap className="py-14 lg:py-20">
        <ul className="border-t-2 border-ru-navy">
          {services.map((service) => (
            <li key={service.id} className="grid gap-x-12 gap-y-4 border-b border-ru-line py-9 lg:grid-cols-12 lg:py-10">
              <h2 className="ru-h3 text-ru-navy lg:col-span-4">{service.title}</h2>
              <div className="lg:col-span-5">
                <p>{service.description}</p>
                <a href={`#inquiry-${service.id}`} className="mt-4 inline-block py-1 text-[0.9375rem] font-semibold text-ru-rose-ink">
                  <span className="ru-link">Ask about this service</span>
                  <span className="sr-only">: {service.title}</span>
                </a>
              </div>
              <ul className="text-[0.9688rem] text-ru-muted lg:col-span-3">
                {service.includes.map((item) => (
                  <li key={item} className="py-1">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[52rem] border-l-[3px] border-ru-rose bg-ru-mist px-6 py-5 text-[0.9688rem]">
          A zero publication fee depends on the journal and the paper. We do not guarantee journal acceptance. Paper
          access is provided only through legal open-access sources, preprints, author-shared papers or approved
          institutional access.
        </p>
      </Wrap>
      <section id="inquiry" className="border-t border-ru-line bg-ru-mist py-16 lg:py-24">
        <Wrap className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="ru-h2 text-ru-navy">Let&apos;s discuss your research goals.</h2>
            <p className="ru-lead mt-6">
              Tell us about your academic needs and the support you are looking for. Our team reviews every request and
              replies by email with the next steps.
            </p>
            <p className="mt-5 text-ru-muted">
              No account is needed. We use your details only to review and answer your inquiry. Sending one does not
              guarantee publication or admission.
            </p>
          </div>
          <div className="relative bg-white p-6 sm:p-10 lg:col-span-7">
            <InquiryForm />
          </div>
        </Wrap>
      </section>
    </>
  );
}
