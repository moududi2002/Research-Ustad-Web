import type { Film } from "@/components/ui/HeroFilm";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";

/** A programme that has been announced but has not opened yet. */
export default function ProgrammePage({
  title,
  film,
  lead,
  topics,
}: {
  title: string;
  film: Film;
  lead: string;
  topics: { name: string; text: string }[];
}) {
  return (
    <>
      <PageHeader film={film} crumbs={[{ name: "Academy", href: "/course" }, { name: title }]} title={title} lead={lead} />
      <Wrap className="grid gap-x-16 gap-y-12 py-14 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <h2 className="ru-h2 text-ru-navy">Opening soon</h2>
          <p className="mt-5 text-ru-muted">
            We are preparing this programme now. Tell us you are interested and we will write to you when it opens.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
            <ButtonLink href="/contact">Tell us you are interested</ButtonLink>
            <ButtonLink href="/course" tone="outline">
              See courses open today
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="font-semibold text-ru-navy">What it will cover</h2>
          <dl className="mt-3 border-t-2 border-ru-navy">
            {topics.map((topic) => (
              <div key={topic.name} className="border-b border-ru-line py-6">
                <dt className="ru-h3 text-ru-navy">{topic.name}</dt>
                <dd className="mt-1.5 text-ru-muted">{topic.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Wrap>
    </>
  );
}
