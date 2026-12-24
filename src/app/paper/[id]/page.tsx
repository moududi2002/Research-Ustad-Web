import CitePaper from "@/components/papers/CitePaper";
import HoverFilm from "@/components/ui/HoverFilm";
import { buttonClass, FactList, PageHeader, Wrap } from "@/components/ui/primitives";
import { apa, bibtex } from "@/lib/citation";
import { SITE_URL } from "@/lib/config";
import { getAllPapers, getPaper } from "@/lib/data";
import { filmOf, filmsOf } from "@/lib/fieldFilm";
import { paperTypeName } from "@/lib/format";
import { researchAreas } from "@/lib/researchAreas";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const paper = await getPaper(id);
  if (!paper) return { title: "Paper not found" };
  const authors = paper.authors.map((author) => author.name);
  return {
    title: paper.title,
    description:
      paper.abstract.slice(0, 180) || `${paperTypeName[paper.type]} by ${authors.slice(0, 4).join(", ")}, ${paper.year}.`,
    alternates: { canonical: `/paper/${id}` },
    // Read by Google Scholar and reference managers
    other: {
      citation_title: paper.title,
      citation_author: authors,
      ...(paper.year && { citation_publication_date: String(paper.year) }),
      ...(paper.venue && { [paper.type === "journal" ? "citation_journal_title" : "citation_conference_title"]: paper.venue }),
      ...(paper.doi && { citation_doi: paper.doi }),
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const { id } = await params;
  const paper = await getPaper(id);
  if (!paper) notFound();

  const published = paper.status === "published";
  const related = (await getAllPapers())
    .filter((other) => other.id !== paper.id)
    .map((other) => ({ other, shared: other.fields.filter((field) => paper.fields.includes(field)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.year - a.other.year)
    .slice(0, 4)
    .map(({ other }) => other);
  const relatedFilms = filmsOf(related, "stacks");
  const fields = researchAreas.filter((area) => paper.fields.includes(area.key));

  const structured = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: paper.title,
    author: paper.authors.map((author) => ({ "@type": "Person", name: author.name })),
    datePublished: paper.year ? String(paper.year) : undefined,
    isPartOf: paper.venue ? { "@type": "Periodical", name: paper.venue } : undefined,
    sameAs: paper.link,
    url: `${SITE_URL}/paper/${paper.id}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        film={filmOf(paper, published ? "stacks" : "flask")}
        size="title"
        crumbs={[published ? { name: "Publications", href: "/published" } : { name: "Ongoing projects", href: "/ongoing-projects" }, { name: paper.title }]}
        kicker={`${published ? paperTypeName[paper.type] : "Work in progress"}${paper.year ? `, ${paper.year}` : ""}`}
        title={paper.title}
      >
        {paper.authors.length > 0 && (
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/85">
            {paper.authors.map((author, index) => (
              <Fragment key={`${author.name}-${index}`}>
                {author.memberId ? (
                  <Link href={`/team-members/${author.memberId}`} className="ru-link font-semibold text-white">
                    {author.name}
                  </Link>
                ) : (
                  author.name
                )}
                {index < paper.authors.length - 1 && ", "}
              </Fragment>
            ))}
          </p>
        )}
        {paper.link && (
          <a href={paper.link} target="_blank" rel="noopener noreferrer" className={buttonClass("gold", "group mt-9")}>
            {paper.doi ? "Read at the publisher" : "Read the paper"}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </PageHeader>

      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="ru-h2 text-ru-navy">Abstract</h2>
          {paper.abstract ? (
            <div className="mt-6 max-w-[44rem] space-y-4 text-[1.125rem] leading-[1.85]">
              {paper.abstract.split(/\n{1,}/).map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-ru-muted">
              {paper.link
                ? "The abstract has not been added here yet. It is on the publisher's page."
                : "The abstract has not been added yet."}
            </p>
          )}
          {paper.keywords.length > 0 && (
            <>
              <h2 className="ru-h3 mt-12 text-ru-navy">Keywords</h2>
              <p className="mt-3 max-w-[44rem]">{paper.keywords.join(", ")}</p>
            </>
          )}
          {fields.length > 0 && (
            <>
              <h2 className="ru-h3 mt-12 text-ru-navy">Research fields</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {fields.map((area) => (
                  <li key={area.key}>
                    <Link
                      href={`/allpapers?field=${area.key}`}
                      className="inline-flex min-h-11 items-center border border-ru-line px-4 text-[0.9375rem] font-medium text-ru-navy transition-colors hover:border-ru-navy"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-5 lg:self-start xl:col-span-4 xl:col-start-9">
          <div className="border-t-[3px] border-ru-gold bg-ru-mist p-6 sm:p-8">
            <h2 className="ru-h3 mb-4 text-ru-navy">Details</h2>
            <FactList
              items={[
                { label: paper.type === "journal" ? "Journal" : "Appeared in", value: paper.venue && <span className="ru-serif-italic font-normal">{paper.venue}</span> },
                { label: "Volume", value: paper.volume },
                { label: "Year", value: paper.year || "" },
                { label: "Ranking", value: paper.rank },
                { label: "Impact factor", value: paper.impactFactor },
                { label: "Citations", value: paper.citations?.toLocaleString("en-US") },
                { label: "Research area", value: paper.researchArea },
                { label: "Funding", value: paper.funding },
                {
                  label: "DOI",
                  value: paper.doi && (
                    <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer" className="ru-link">
                      {paper.doi}
                    </a>
                  ),
                },
              ]}
            />
          </div>
          {published && (
            <CitePaper
              formats={[
                { name: "APA", text: apa(paper) },
                { name: "BibTeX", text: bibtex(paper) },
              ]}
            />
          )}
        </aside>
      </Wrap>

      {related.length > 0 && (
        <section className="border-t border-ru-line bg-ru-mist py-14 lg:py-20">
          <Wrap>
            <h2 className="ru-h2 text-ru-navy">Related papers</h2>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((other) => (
                <li key={other.id}>
                  <Link href={`/paper/${other.id}`} className="group flex h-full flex-col bg-white">
                    <span className="relative block aspect-[16/8] overflow-hidden bg-ru-navy">
                      <HoverFilm film={relatedFilms[other.id]} />
                    </span>
                    <span className="flex grow flex-col p-6">
                      <span className="font-semibold leading-snug text-ru-navy">
                        <span className="ru-hoverline">{other.title}</span>
                      </span>
                      <span className="mt-auto block pt-4 text-[0.875rem] text-ru-muted">
                        {[other.venue, other.year].filter(Boolean).join(", ")}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}
    </article>
  );
}
