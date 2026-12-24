import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group -mt-2 mb-3 inline-flex min-h-10 items-center gap-2 text-[0.9375rem] font-semibold text-ru-gold-ink">
      <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 ease-ru group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}
