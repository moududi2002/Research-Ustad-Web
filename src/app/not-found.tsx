import { ButtonLink, PageHeader } from "@/components/ui/primitives";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHeader
      film="flock"
      crumbs={[{ name: "Page not found" }]}
      title="This page does not exist."
      lead="The address may have a typing mistake, or the page may have been removed."
    >
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" tone="gold">
          Go to the homepage
        </ButtonLink>
        <ButtonLink href="/published" tone="outline-light">
          Browse publications
        </ButtonLink>
      </div>
    </PageHeader>
  );
}
