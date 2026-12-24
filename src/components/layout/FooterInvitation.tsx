"use client";

import { ButtonLink, Wrap } from "@/components/ui/primitives";
import { legalLinks } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

/** Pages that end in a contact link of their own, or where someone is in the middle of something. */
const without = [
  "/",
  "/contact",
  "/login",
  "/forget-password",
  "/reset-password",
  "/payment/result",
  ...legalLinks.map((link) => link.href),
];

/** Invitation above the footer, over a still of the flying papers. */
export default function FooterInvitation() {
  if (without.includes(usePathname())) return null;
  return (
    <div className="relative overflow-hidden bg-ru-navy">
      <Image
        src="/film/flock.webp"
        alt=""
        fill
        sizes="100vw"
        className="ru-film object-cover object-right opacity-45 lg:opacity-70"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ru-navy from-15% via-ru-navy/70 via-50% to-transparent to-75%" />
      <Wrap className="relative flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div>
          <p className="ru-h2 max-w-[20ch] text-white">Every good study starts with a conversation.</p>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] text-white/85">
            Bring us a question, a draft or just an interest. We will help you find the next step.
          </p>
        </div>
        <ButtonLink href="/contact" tone="gold" className="shrink-0 self-start lg:self-center">
          Start a Conversation
          <ArrowUpRight aria-hidden className="size-4" />
        </ButtonLink>
      </Wrap>
    </div>
  );
}
