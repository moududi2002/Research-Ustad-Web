"use client";

import { buttonClass, Wrap } from "@/components/ui/primitives";
import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <Wrap className="py-24 lg:py-40">
      <h1 className="ru-h1 max-w-[18ch] text-ru-navy">This page could not be loaded.</h1>
      <p className="ru-lead mt-6 max-w-[36rem] text-ru-muted">
        The server that holds our data did not answer. Wait a moment and try again.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className={buttonClass("navy", "cursor-pointer")}>
          Try again
        </button>
        <Link href="/contact" className={buttonClass("outline")}>
          Contact us
        </Link>
      </div>
    </Wrap>
  );
}
