import { ButtonLink, Wrap } from "@/components/ui/primitives";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Wrap className="py-24 lg:py-40">
      <h1 className="ru-h1 max-w-[16ch] text-ru-navy">This page does not exist.</h1>
      <p className="ru-lead mt-6 max-w-[36rem] text-ru-muted">
        The address may have a typing mistake, or the page may have been removed.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/published" tone="outline">
          Browse publications
        </ButtonLink>
      </div>
    </Wrap>
  );
}
