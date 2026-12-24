import { courseFacts, isOpen } from "@/lib/courses";
import type { Course } from "@/lib/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink, MoreLink, Section } from "@/components/ui/primitives";
import Poster from "@/components/ui/Poster";
import Reveal from "@/components/ui/Reveal";

const programmes = [
  {
    name: "Trending skills",
    href: "/trending",
    description: "Cybersecurity, AI & machine learning, data science, and LLMs.",
  },
  {
    name: "Higher study",
    href: "/higher-study",
    description: "Abroad opportunities, scholarships, university guidance, and application support.",
  },
  {
    name: "Language",
    href: "/language",
    description: "IELTS and PTE preparation, academic writing, and communication skills.",
  },
];

export default function Academy({ courses }: { courses: Course[] }) {
  // Courses that can still be joined come first.
  const [lead, ...others] = [...courses].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a))).slice(0, 3);
  return (
    <Section number="05" name="Research Academy" id="services">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Courses and workshops for people starting out in research.</h2>

      {lead && (
        <Reveal className="mt-12 lg:mt-16">
          <article className="group grid gap-x-14 gap-y-8 lg:grid-cols-10">
            <Link href={`/course/${lead.id}`} className="lg:col-span-6" tabIndex={-1} aria-hidden>
              <Poster
                src={lead.image}
                alt=""
                sizes="(max-width: 1024px) 92vw, 660px"
                className="aspect-[3/2]"
              />
            </Link>
            <div className="lg:col-span-4 lg:self-center">
              {isOpen(lead) && <p className="mb-3 font-semibold text-ru-rose-ink">Enrolment open</p>}
              <h3 className="font-ru-display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-tight tracking-[-0.02em] text-ru-navy">
                <Link href={`/course/${lead.id}`} className="ru-hoverline">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-4 text-ru-muted line-clamp-4">{lead.description}</p>
              <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ru-line pt-5">
                {courseFacts(lead).map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.875rem] text-ru-muted">{fact.label}</dt>
                    <dd className="font-semibold text-ru-navy">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href={`/course/${lead.id}`} className="mt-8">
                See course details
              </ButtonLink>
            </div>
          </article>
        </Reveal>
      )}

      {others.length > 0 && (
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20">
          {others.map((course) => (
            <article key={course.id} className="group grid gap-6 border-t border-ru-line pt-6 lg:grid-cols-[11rem_1fr]">
              <Link href={`/course/${course.id}`} tabIndex={-1} aria-hidden>
                <Poster src={course.image} alt="" sizes="(max-width: 1024px) 45vw, 180px" className="aspect-[4/3]" />
              </Link>
              <div>
                <h3 className="ru-h3 text-ru-navy">
                  <Link href={`/course/${course.id}`} className="ru-hoverline">
                    {course.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[0.9375rem] text-ru-muted">
                  {courseFacts(course)
                    .filter((fact) => fact.label !== "Taught in")
                    .map((fact) => (
                      <span key={fact.label} className="block">
                        {fact.label}: <span className="text-ru-ink">{fact.value}</span>
                      </span>
                    ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
      <MoreLink href="/course" className="mt-10 text-ru-navy">
        All courses and workshops
      </MoreLink>

      <div className="mt-16 grid border-t-2 border-ru-navy lg:mt-24 lg:grid-cols-3">
        {programmes.map((programme) => (
          <Link
            key={programme.href}
            href={programme.href}
            className="group flex flex-col border-b border-ru-line py-7 transition-colors hover:bg-ru-mist lg:border-b-0 lg:border-l lg:px-7 lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="flex items-center justify-between gap-4">
              <span className="ru-h3 text-ru-navy">{programme.name}</span>
              <ArrowRight
                aria-hidden
                className="size-5 text-ru-rose-ink transition-transform duration-300 ease-ru group-hover:translate-x-1.5"
              />
            </span>
            <span className="mt-2 text-ru-muted">{programme.description}</span>
            <span className="mt-4 text-[0.875rem] font-semibold text-ru-rose-ink">Coming soon</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
