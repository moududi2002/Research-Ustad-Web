import { cn } from "@/lib/cn";
import { legalLinks } from "@/lib/site";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink, PageHeader, Wrap } from "@/components/ui/primitives";

export default function LegalPage({
  title,
  lead,
  updated,
  path,
  sections,
  children,
}: {
  title: string;
  lead: string;
  updated: string;
  path: string;
  sections: { id: string; name: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader film="shield" crumbs={[{ name: title }]} title={title} lead={lead} />
      <Wrap className="grid gap-x-16 gap-y-10 py-14 lg:grid-cols-12 lg:py-24">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-2">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 border-b border-ru-line pb-4 lg:block">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={link.href === path ? "page" : undefined}
                    className={cn(
                      "inline-block py-1.5 font-semibold",
                      link.href === path ? "text-ru-gold-ink" : "text-ru-navy hover:text-ru-gold-ink"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <details className="group mt-4 lg:hidden">
              <summary className="cursor-pointer py-2 font-semibold text-ru-navy">On this page</summary>
              <Contents sections={sections} />
            </details>
            <nav aria-label="On this page" className="mt-5 hidden lg:block">
              <Contents sections={sections} />
            </nav>
          </div>
        </aside>
        <div className="lg:col-span-8">
          <p className="mb-8 text-[0.9375rem] text-ru-muted">Last updated {updated}</p>
          <article className="ru-prose max-w-[46rem]">{children}</article>
          <div className="mt-16 max-w-[46rem] border-t-2 border-ru-navy pt-8">
            <h2 className="ru-h3 text-ru-navy">Something unclear?</h2>
            <p className="mt-2 text-ru-muted">Write to us and we will explain how a policy applies to you.</p>
            <ButtonLink href="/contact" className="mt-6">
              Contact Research Ustad
            </ButtonLink>
          </div>
        </div>
      </Wrap>
    </>
  );
}

const Contents = ({ sections }: { sections: { id: string; name: string }[] }) => (
  <ol className="text-[0.9375rem]">
    {sections.map((section, index) => (
      <li key={section.id} className="grid grid-cols-[1.9rem_1fr]">
        <span className="py-1 text-ru-muted">{index + 1}.</span>
        <a href={`#${section.id}`} className="py-1 leading-snug text-ru-muted hover:text-ru-navy">
          {section.name}
        </a>
      </li>
    ))}
  </ol>
);
