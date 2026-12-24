import FilmTile from "@/components/ui/FilmTile";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader
        film="compass"
        crumbs={[{ name: "Page not found" }]}
        title="This page does not exist."
        lead="The address may have a typing mistake, or the page may have been removed."
      >
        <ButtonLink href="/" tone="gold" className="mt-9">
          Go to the homepage
        </ButtonLink>
      </PageHeader>
      <Wrap className="py-14 lg:py-20">
        <h2 className="ru-h2 text-ru-navy">Try one of these</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <li>
            <FilmTile film="stacks" href="/published" title="Publications" text="Search every paper our members have published." />
          </li>
          <li>
            <FilmTile film="people" href="/team-members" title="People" text="Researchers, mentors and advisors." />
          </li>
          <li>
            <FilmTile film="book" href="/course" title="Academy" text="Courses and workshops on doing research." />
          </li>
          <li>
            <FilmTile film="pen" href="/services" title="Services" text="Help with a thesis, a paper or a project." />
          </li>
        </ul>
      </Wrap>
    </>
  );
}
