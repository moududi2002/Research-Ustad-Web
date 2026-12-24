import HeroFilm from "@/components/ui/HeroFilm";
import PaperStacks from "@/components/ui/PaperStacks";
import { Heading, MoreLink, Wrap } from "@/components/ui/primitives";
import type { Paper } from "@/lib/types";
import Link from "next/link";
import PublicationList from "./PublicationList";

const top = (papers: Paper[]) => papers.slice(0, 5);

export default function Publications({ papers, ongoing }: { papers: Paper[]; ongoing: Paper[] }) {
  if (papers.length === 0) return null;
  return (
    <section id="publications" className="py-20 lg:py-28">
      <Wrap>
        <Heading link={{ name: `See all ${papers.length} publications`, href: "/published" }}>
          Recent peer-reviewed work from our members.
        </Heading>

        <div className="mt-10 grid gap-x-14 gap-y-12 lg:mt-14 lg:grid-cols-12">
          {/* The figure stays in view while the list beside it scrolls */}
          <div className="lg:col-span-5">
            <div className="ru-dark bg-ru-navy-deep p-6 pb-4 pt-8 text-white [container-type:inline-size] sm:p-10 sm:pb-6 lg:sticky lg:top-28 lg:p-8 lg:pb-4 xl:p-10 xl:pb-6">
              <PaperStacks papers={papers.map(({ id, slug, title, year, venue, type }) => ({ id, slug, title, year, venue, type }))} />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <PublicationList
              lists={{
                all: top(papers),
                journal: top(papers.filter((paper) => paper.type === "journal")),
                conference: top(papers.filter((paper) => paper.type === "conference")),
              }}
            />
          </div>
        </div>

        {ongoing.length > 0 && (
          <div className="mt-20 grid lg:mt-28 lg:grid-cols-12">
            <div className="ru-dark relative min-h-[27rem] overflow-hidden bg-ru-navy p-7 text-white sm:p-10 lg:col-span-5">
              <HeroFilm
                film="flask"
                lazy
                className="ru-film inset-x-0 bottom-0 h-[68%] object-cover object-right [mask-image:linear-gradient(to_bottom,transparent,#000_22%)]"
                buttonClassName="bottom-4 left-4 sm:left-4 lg:bottom-4 lg:left-4"
              />
              <h3 className="ru-title relative">In progress now</h3>
              <p className="relative mt-3 max-w-[30ch] text-white/85">
                Studies our members are working on, before they reach a journal.
              </p>
            </div>
            <div className="flex flex-col bg-ru-mist px-7 py-4 sm:px-10 sm:py-6 lg:col-span-7 lg:px-12">
              <ul className="grow divide-y divide-ru-line">
                {ongoing.slice(0, 5).map((paper) => (
                  <li key={paper.id}>
                    <Link href={`/paper/${paper.slug}`} className="group block py-5">
                      <span className="ru-hoverline text-[1.0625rem] font-medium leading-snug text-ru-navy">{paper.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <MoreLink href="/ongoing-projects" className="my-3 self-start text-ru-navy">
                All ongoing projects
              </MoreLink>
            </div>
          </div>
        )}
      </Wrap>
    </section>
  );
}
