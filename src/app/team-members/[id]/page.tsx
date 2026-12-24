import MemberPapers from "@/components/people/MemberPapers";
import PaperStacks from "@/components/ui/PaperStacks";
import JsonLd from "@/components/ui/JsonLd";
import Portrait from "@/components/ui/Portrait";
import HeroFilm from "@/components/ui/HeroFilm";
import { Breadcrumbs, Wrap } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { getMember } from "@/lib/data";
import { formatDate, plural, summary } from "@/lib/format";
import type { MemberDetail } from "@/lib/types";
import { roleOf } from "@/lib/people";
import { absolute, organization, shareImage, shareMeta } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import type { ReactNode } from "react";

type Props = { params: Promise<{ id: string }> };

// Each page is built on its first visit and refreshed at most once a minute
export const revalidate = 60;
export const generateStaticParams = async () => [];

/** Role, workplace and papers in a sentence or two, as many as fit in a search result. */
function introduction(member: MemberDetail) {
  const place = member.institution && member.institution !== "Research Ustad" ? ` and ${member.position || "member"} at ${member.institution}` : "";
  const facts = [
    `${member.name}, ${roleOf(member)} at Research Ustad${place}.`,
    member.interests.length > 0 && `Research interests: ${member.interests.slice(0, 4).join(", ")}.`,
    member.papers.length > 1 ? `See ${member.papers.length} papers and the full profile.` : "See the full profile and research.",
  ].filter(Boolean);
  const all = facts.join(" ");
  if (all.length <= 165) return all;
  const short = `${facts[0]} ${facts[facts.length - 1]}`;
  return short.length <= 165 ? short : summary(String(facts[0]));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const member = await getMember(id);
  if (!member) return { title: "Member not found" };
  return shareMeta({
    title: `${member.name}, ${roleOf(member)}`,
    description: introduction(member),
    path: `/team-members/${member.slug}`,
    image: shareImage("member", member.slug),
    type: "profile",
  });
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
      <h2 className="ru-h3 text-ru-navy lg:col-span-3">{title}</h2>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </section>
  );
}

export default async function MemberPage({ params }: Props) {
  const { id } = await params;
  const member = await getMember(id);
  if (!member) notFound();
  // Addresses with the id, and any other spelling of the name, lead to the one address
  if (member.slug !== id) permanentRedirect(`/team-members/${member.slug}`);

  const published = member.papers.filter((paper) => paper.status === "published");
  const ongoing = member.papers.filter((paper) => paper.status !== "published");
  const job = [member.position, member.department, member.institution].filter(Boolean).join(", ");
  const empty =
    !member.about && !member.interests.length && !member.papers.length && !member.awards.length && !member.conferences.length && !member.posts.length;

  return (
    <>
      <JsonLd
        data={{
          "@type": "ProfilePage",
          url: absolute(`/team-members/${member.slug}`),
          mainEntity: {
            "@type": "Person",
            "@id": absolute(`/team-members/${member.slug}#person`),
            name: member.name,
            url: absolute(`/team-members/${member.slug}`),
            image: member.photo,
            description: member.about ? summary(member.about, 300) : undefined,
            jobTitle: roleOf(member),
            memberOf: organization,
            affiliation: member.institution ? { "@type": "Organization", name: member.institution } : undefined,
            sameAs: member.links.length ? member.links.map((link) => link.href) : undefined,
            knowsAbout: member.interests.length ? member.interests : undefined,
            award: member.awards.length ? member.awards : undefined,
          },
        }}
      />
      <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
        <HeroFilm
          film="people"
          className="ru-film hidden object-cover object-right opacity-25 lg:inset-y-0 lg:right-[max(0px,calc((100vw-1560px)/2))] lg:block lg:h-full lg:w-[75rem] lg:max-w-[88%]"
          buttonClassName="hidden lg:grid"
        />
        <Wrap className="relative pb-14 pt-8 lg:pb-20 lg:pt-10">
          <Breadcrumbs items={[{ name: "People", href: "/team-members" }, { name: member.name }]} light />
          <div className="mt-10 grid gap-x-14 gap-y-9 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <Portrait
              src={member.photo}
              name={member.name}
              sizes="(max-width: 1024px) 60vw, 330px"
              className="w-[60%] max-w-[18rem] lg:col-span-3 lg:w-full lg:max-w-none"
            />
            <div className="lg:col-span-9">
              <p className="font-semibold text-ru-gold">{roleOf(member)}</p>
              <h1 className="ru-h1 mt-2">{member.name}</h1>
              {job && <p className="ru-lead mt-5 max-w-[44rem] text-white/85">{job}</p>}
              {member.degree && <p className="mt-2 max-w-[44rem] text-white/70">{member.degree}</p>}
              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[0.9688rem] font-semibold">
                {member.email && (
                  <li>
                    <a href={`mailto:${member.email}`} className="ru-link inline-flex min-h-8 items-center">
                      {member.email}
                    </a>
                  </li>
                )}
                {member.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-8 items-center gap-1.5"
                    >
                      <span className="ru-link">{link.label}</span>
                      <ArrowUpRight aria-hidden className="size-4 opacity-70" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </header>

      {(empty || member.about || member.interests.length > 0) && (
        <Wrap className="grid gap-x-16 gap-y-12 py-14 lg:grid-cols-12 lg:py-24">
          {empty && <p className="text-ru-muted lg:col-span-12">{member.name} has not added a profile yet.</p>}
          {member.about && (
            <section className={member.interests.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
              <h2 className="ru-h2 text-ru-navy">About</h2>
              <div
                className={cn(
                  "ru-lead mt-6 space-y-4",
                  member.interests.length === 0 && member.about.length > 700 ? "lg:columns-2 lg:gap-x-16" : "max-w-[46rem]"
                )}
              >
                {member.about.split(/\n+/).map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </section>
          )}
          {member.interests.length > 0 && (
            <section className={member.about ? "border-t-[3px] border-ru-gold bg-ru-mist p-7 sm:p-10 lg:col-span-5 lg:self-start" : "lg:col-span-12"}>
              <h2 className="ru-title text-ru-navy">Research interests</h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {member.interests.map((interest) => (
                  <li key={interest} className="bg-white px-4 py-2 text-[0.9688rem] font-medium text-ru-navy ring-1 ring-ru-line">
                    {interest}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Wrap>
      )}

      {published.length > 2 && (
        <section className="ru-dark bg-ru-navy py-16 text-white lg:py-24">
          <Wrap className="grid items-end gap-x-16 gap-y-12 lg:grid-cols-12">
            <dl className="flex gap-x-12 lg:col-span-5 lg:block lg:space-y-9">
              <div className="flex flex-col-reverse">
                <dt className="mt-2 text-white/75">Published papers</dt>
                <dd className="font-ru-display text-[clamp(2.8rem,2.2rem+2.4vw,4.5rem)] leading-none tracking-[-0.04em]">
                  {published.length}
                </dd>
              </div>
              {member.citations > 0 && (
                <div className="flex flex-col-reverse">
                  <dt className="mt-2 text-white/75">Citations</dt>
                  <dd className="font-ru-display text-[clamp(2.8rem,2.2rem+2.4vw,4.5rem)] leading-none tracking-[-0.04em]">
                    {member.citations.toLocaleString("en-US")}
                  </dd>
                </div>
              )}
            </dl>
            <div className="[container-type:inline-size] lg:col-span-7">
              <PaperStacks papers={published.map(({ id, slug, title, year, venue, type }) => ({ id, slug, title, year, venue, type }))} />
            </div>
          </Wrap>
        </section>
      )}

      <Wrap className="space-y-16 py-14 empty:hidden lg:space-y-24 lg:py-24">
        {published.length > 0 && (
          <section>
            <h2 className="ru-h2 mb-8 text-ru-navy">
              {published.length > 2 ? "Publications" : plural(published.length, "publication")}
            </h2>
            <MemberPapers papers={published} />
          </section>
        )}
        {ongoing.length > 0 && (
          <section>
            <h2 className="ru-h2 mb-8 text-ru-navy">Work in progress</h2>
            <MemberPapers papers={ongoing} />
          </section>
        )}
        {member.awards.length > 0 && (
          <Block title="Awards">
            <ul className="border-t-2 border-ru-navy">
              {member.awards.map((award, index) => (
                <li key={index} className="border-b border-ru-line py-4">
                  {award}
                </li>
              ))}
            </ul>
          </Block>
        )}
        {member.conferences.length > 0 && (
          <Block title="Conferences">
            <ul className="border-t-2 border-ru-navy">
              {member.conferences.map((item, index) => (
                <li key={index} className="border-b border-ru-line py-5">
                  <p className="font-semibold leading-snug text-ru-navy">{item.name || item.topic}</p>
                  {item.name && item.topic && <p className="mt-1.5">{item.topic}</p>}
                  {item.role && <p className="mt-1 text-[0.9375rem] text-ru-muted">{item.role}</p>}
                </li>
              ))}
            </ul>
          </Block>
        )}
        {member.posts.length > 0 && (
          <Block title="Articles">
            <ul className="border-t-2 border-ru-navy">
              {member.posts.map((post) => (
                <li key={post.id} className="border-b border-ru-line">
                  <Link href={`/blog/${post.slug}`} className="group block py-5">
                    <span className="ru-hoverline text-[1.125rem] font-semibold leading-snug text-ru-navy">{post.title}</span>
                    <span className="mt-1 block text-[0.9375rem] text-ru-muted">{formatDate(post.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </Wrap>
    </>
  );
}
