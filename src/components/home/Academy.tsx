import FilmTile from "@/components/ui/FilmTile";
import { ButtonLink, Heading, Wrap } from "@/components/ui/primitives";
import Poster from "@/components/ui/Poster";
import Reveal from "@/components/ui/Reveal";
import { courseFacts, isOpen } from "@/lib/courses";
import type { Course } from "@/lib/types";
import Link from "next/link";

const programmes = [
  {
    film: "bulb",
    title: "Trending skills",
    href: "/trending",
    text: "Cybersecurity, AI & machine learning, data science, and LLMs.",
  },
  {
    film: "globe",
    title: "Higher study",
    href: "/higher-study",
    text: "Abroad opportunities, scholarships, university guidance, and application support.",
  },
  {
    film: "speech",
    title: "Language",
    href: "/language",
    text: "IELTS and PTE preparation, academic writing, and communication skills.",
  },
] as const;

export default function Academy({ courses }: { courses: Course[] }) {
  // Courses that can still be joined come first.
  const [lead, ...others] = [...courses].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a))).slice(0, 3);
  return (
    <section id="services" className="py-20 lg:py-28">
      <Wrap>
        <Heading link={{ name: "All courses and workshops", href: "/course" }}>
          Courses and workshops for people starting out in research.
        </Heading>

        {lead && (
          <Reveal className="mt-10 lg:mt-14">
            <article className="group grid border-t-[3px] border-ru-gold bg-ru-mist lg:grid-cols-12">
              <Link href={`/course/${lead.id}`} className="block lg:col-span-7" tabIndex={-1} aria-hidden>
                <Poster
                  src={lead.image}
                  alt=""
                  sizes="(max-width: 1024px) 92vw, 760px"
                  className="aspect-[3/2] bg-[#dbe6f3] lg:aspect-auto lg:h-full lg:min-h-[30rem] [&_img]:p-4 sm:[&_img]:p-8"
                />
              </Link>
              <div className="p-7 sm:p-10 lg:col-span-5 lg:self-center lg:p-12">
                {isOpen(lead) && <p className="mb-3 font-semibold text-ru-gold-ink">Enrolment open</p>}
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
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {others.map((course) => (
              <article key={course.id} className="group grid bg-ru-mist sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)]">
                <Link href={`/course/${course.id}`} tabIndex={-1} aria-hidden>
                  <Poster
                    src={course.image}
                    alt=""
                    sizes="(max-width: 640px) 92vw, 210px"
                    className="aspect-[16/10] bg-[#dbe6f3] sm:aspect-auto sm:h-full sm:min-h-[12rem]"
                  />
                </Link>
                <div className="p-6 sm:p-7">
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

        <h3 className="ru-title mt-20 text-ru-navy lg:mt-24">In preparation</h3>
        <ul className="mt-7 grid gap-4 md:grid-cols-3">
          {programmes.map((programme) => (
            <li key={programme.href}>
              <FilmTile {...programme} note="Coming soon" />
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
