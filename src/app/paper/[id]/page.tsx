import JsonLd from "@/components/ui/JsonLd";
import CitePaper from "@/components/papers/CitePaper";
import PaperCards from "@/components/papers/PaperCards";
import { buttonClass, FactList, PageHeader, Wrap } from "@/components/ui/primitives";
import { apa, bibtex } from "@/lib/citation";
import { getAllPapers, getPaper, memberPath } from "@/lib/data";
import { filmOf } from "@/lib/fieldFilm";
import { authorLine, paperTypeName, summary } from "@/lib/format";
import { absolute, shareImage, shareMeta } from "@/lib/seo";
import { researchAreas } from "@/lib/researchAreas";
import { ArrowUpRight } from "lucide-react";
import type { PaperDetail } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Fragment } from "react";

type Props = { params: Promise<{ id: string }> };

// Each page is built on its first visit and refreshed at most once a minute
export const revalidate = 60;
export const generateStaticParams = async () => [];

/** For papers without an abstract: what it is, who wrote it, where it appeared. */
const about = (paper: PaperDetail) =>
  summary(
    `${paper.status === "published" ? paperTypeName[paper.type] : "Ongoing research"} by ${authorLine(paper.authors.map((author) => author.name), 3)}` +
      `${paper.venue ? `, ${paper.venue}` : ""}${paper.year ? ` (${paper.year})` : ""}. Authors, citation and related papers at Research Ustad.`
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const paper = await getPaper(id);
  if (!paper) return { title: "Paper not found" };
  const authors = paper.authors.map((author) => author.name);
  return {
    ...shareMeta({
      title: paper.title,
      alone: true,
      description: paper.abstract.length > 100 ? summary(paper.abstract) : summary(`${paper.abstract} ${about(paper)}`.trim()),
      path: `/paper/${paper.slug}`,
      image: shareImage("paper", paper.slug),
      type: "article",
      authors,
    }),
    // Read by Google Scholar and reference managers
    other: {
      citation_title: paper.title,
      citation_author: authors,
      ...(paper.year && { citation_publication_date: String(paper.year) }),
      ...(paper.venue && { [paper.type === "journal" ? "citation_journal_title" : "citation_conference_title"]: paper.venue }),
      ...(paper.volume && { citation_volume: paper.volume }),
      ...(paper.doi && { citation_doi: paper.doi }),
      ...(paper.keywords.length > 0 && { citation_keywords: paper.keywords.join("; ") }),
      citation_abstract_html_url: absolute(`/paper/${paper.slug}`),
      citation_language: "en",
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const { id } = await params;
  const paper = await getPaper(id);
  if (!paper) notFound();
  // Addresses with the full id, or with an earlier title, lead to the one address
  if (paper.slug !== id) permanentRedirect(`/paper/${paper.slug}`);

  const published = paper.status === "published";
  const authorPaths = await Promise.all(paper.authors.map((author) => (author.memberId ? memberPath(author.memberId) : "")));
  const related = (await getAllPapers())
    .filter((other) => other.id !== paper.id)
    .map((other) => ({ other, shared: other.fields.filter((field) => paper.fields.includes(field)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.year - a.other.year)
    .slice(0, 4)
    .map(({ other }) => other);
  const fields = researchAreas.filter((area) => paper.fields.includes(area.key));

  const structured = {
    "@type": "ScholarlyArticle",
    "@id": absolute(`/paper/${paper.slug}`),
    mainEntityOfPage: absolute(`/paper/${paper.slug}`),
    headline: paper.title,
    abstract: paper.abstract || undefined,
    image: absolute(shareImage("paper", paper.slug)),
    inLanguage: "en",
    keywords: paper.keywords.length ? paper.keywords : undefined,
    creativeWorkStatus: published ? "Published" : "Draft",
    author: paper.authors.map((author, index) => ({
      "@type": "Person",
      name: author.name,
      url: authorPaths[index] ? absolute(authorPaths[index]) : undefined,
    })),
    datePublished: paper.year ? String(paper.year) : undefined,
    dateModified: paper.updated,
    isPartOf: paper.venue ? { "@type": { journal: "Periodical", conference: "CreativeWork", "book chapter": "Book" }[paper.type], name: paper.venue } : undefined,
    identifier: paper.doi ? { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi } : undefined,
    sameAs: paper.link,
    url: absolute(`/paper/${paper.slug}`),
  };

  return (
    <article>
      <JsonLd data={structured} />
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
                  <Link href={authorPaths[index]} className="ru-link font-semibold text-white">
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
            <PaperCards papers={related} className="mt-9" />
          </Wrap>
        </section>
      )}
    </article>
  );
}
