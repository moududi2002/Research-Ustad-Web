"use client";

import { buttonClass, PageHeader } from "@/components/ui/primitives";
import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="pb-14 lg:pb-20">
      <PageHeader
        film="gears"
        crumbs={[{ name: "Not available" }]}
        title="This page could not be loaded."
        lead="The server that holds our data did not answer. Wait a moment and try again."
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClass("gold", "cursor-pointer")}>
            Try again
          </button>
          <Link href="/contact" className={buttonClass("outline-light")}>
            Contact us
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
