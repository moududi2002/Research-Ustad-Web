import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getAllPapers, getCourses, getEvents, getMembers, getPosts } from "@/lib/data";
import { plural } from "@/lib/format";
import { groupByRole } from "@/lib/people";
import { pageMeta } from "@/lib/seo";
import { legalLinks, type NavLink } from "@/lib/site";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export const revalidate = 60;
export const metadata = pageMeta("/site-map");

const groups: { name: string; links: NavLink[] }[] = [
  {
    name: "Research",
    links: [
      { name: "Research fields", href: "/#focus" },
      { name: "Publications", href: "/published" },
      { name: "Ongoing projects", href: "/ongoing-projects" },
      { name: "All papers", href: "/allpapers" },
      { name: "International conferences", href: "/international-conferences" },
      { name: "Achievements", href: "/achievements" },
    ],
  },
  {
    name: "Academy",
    links: [
      { name: "Courses and workshops", href: "/course" },
      { name: "Trending skills", href: "/trending" },
      { name: "Higher study", href: "/higher-study" },
      { name: "Language", href: "/language" },
      { name: "Services", href: "/services" },
    ],
  },
  {
    name: "Organization",
    links: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about-us" },
      { name: "People", href: "/team-members" },
      { name: "Events", href: "/event" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
      { name: "Log in", href: "/login" },
    ],
  },
  { name: "Legal", links: legalLinks },
];

const Links = ({ items, className }: { items: NavLink[]; className?: string }) => (
  <ul className={className}>
    {items.map((item) => (
      <li key={item.href} className="break-inside-avoid">
        <Link href={item.href} className="inline-block py-1.5 leading-snug text-ru-navy">
          <span className="ru-hoverline">{item.name}</span>
        </Link>
      </li>
    ))}
  </ul>
);

/** One kind of page: its name and number in the margin, the links beside them. */
const Part = ({ name, count, children }: { name: string; count: string; children: ReactNode }) => (
  <section className="grid gap-x-12 gap-y-5 border-t border-ru-line py-10 lg:grid-cols-12 lg:py-14">
    <div className="lg:col-span-3">
      <h2 className="ru-h3 text-ru-navy">{name}</h2>
      <p className="mt-1 text-[0.9375rem] text-ru-muted">{count}</p>
    </div>
    <div className="min-w-0 lg:col-span-9">{children}</div>
  </section>
);

export default async function SiteMapPage() {
  const [papers, members, courses, events, posts] = await Promise.all([getAllPapers(), getMembers(), getCourses(), getEvents(), getPosts()]);
  const years = [...new Set(papers.map((paper) => paper.year))];
  const titled = (path: string, items: { title: string; slug: string }[]) => items.map((item) => ({ name: item.title, href: `${path}/${item.slug}` }));

  return (
    <>
      <PageHeader film="compass" crumbs={[{ name: "Sitemap" }]} title="Sitemap" lead="Every page of this website, in one place." />
      <Wrap className="py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-14 md:grid-cols-4 lg:pb-20">
          {groups.map((group) => (
            <section key={group.name}>
              <h2 className="ru-h3 mb-3 text-ru-navy">{group.name}</h2>
              <Links items={group.links} />
            </section>
          ))}
        </div>

        {courses.length > 0 && (
          <Part name="Courses" count={plural(courses.length, "course or workshop", "courses and workshops")}>
            <Links items={titled("/course", courses)} />
          </Part>
        )}
        {events.length > 0 && (
          <Part name="Events" count={plural(events.length, "event")}>
            <Links items={titled("/event", events)} />
          </Part>
        )}
        {posts.length > 0 && (
          <Part name="Blog" count={plural(posts.length, "article")}>
            <Links items={titled("/blog", posts)} />
          </Part>
        )}
        {members.length > 0 && (
          <Part name="People" count={plural(members.length, "profile")}>
            <div className="space-y-8">
              {groupByRole(members).map((role) => (
                <div key={role.key}>
                  <h3 className="font-semibold text-ru-gold-ink">{role.many}</h3>
                  <Links
                    items={role.members.map((member) => ({ name: member.name, href: `/team-members/${member.slug}` }))}
                    className="mt-1.5 gap-x-10 sm:columns-2 lg:columns-3"
                  />
                </div>
              ))}
            </div>
          </Part>
        )}
        {papers.length > 0 && (
          <Part name="Papers" count={plural(papers.length, "paper")}>
            {years.map((year, index) => {
              const found = papers.filter((paper) => paper.year === year);
              return (
                <details key={year} open={index === 0} className="group border-b border-ru-line first:border-t">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 text-ru-navy [&::-webkit-details-marker]:hidden">
                    <h3 className="font-ru-display text-[1.25rem]">{year || "No year"}</h3>
                    <span className="text-[0.9375rem] text-ru-muted">{plural(found.length, "paper")}</span>
                    <ChevronDown aria-hidden className="ml-auto size-5 transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <Links items={titled("/paper", found)} className="pb-6" />
                </details>
              );
            })}
          </Part>
        )}
      </Wrap>
    </>
  );
}
