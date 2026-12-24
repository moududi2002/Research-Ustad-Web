import Portrait from "@/components/ui/Portrait";
import { cn } from "@/lib/cn";
import { roleOf } from "@/lib/people";
import type { Member } from "@/lib/types";
import Link from "next/link";

/** A portrait with the name on a panel beneath it, so nothing covers the face. */
export default function MemberTile({
  member,
  showPlace = false,
  sizes = "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 250px",
  className,
}: {
  member: Member;
  /** Adds the institution. */
  showPlace?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Link href={`/team-members/${member.slug}`} className={cn("group flex h-full flex-col bg-ru-mist", className)}>
      <Portrait src={member.photo} name={member.name} sizes={sizes} className="aspect-[1/1.08]" />
      <span className="block grow border-t-[3px] border-transparent p-3.5 transition-colors duration-300 group-hover:border-ru-gold sm:p-4">
        <span className="block font-semibold leading-snug text-ru-navy">{member.name}</span>
        <span className="mt-1 block text-[0.875rem] leading-snug text-ru-gold-ink">{roleOf(member)}</span>
        {showPlace && member.institution && (
          <span className="mt-1.5 text-[0.875rem] leading-snug text-ru-muted line-clamp-2">{member.institution}</span>
        )}
      </span>
    </Link>
  );
}

/** The founder on the homepage: a large portrait with the name set over its foot. */
export function LeadTile({ member }: { member: Member }) {
  return (
    <Link href={`/team-members/${member.slug}`} className="ru-dark group relative block size-full overflow-hidden bg-ru-navy">
      <Portrait
        src={member.photo}
        name={member.name}
        sizes="(max-width: 640px) 92vw, 430px"
        className="aspect-[4/5] size-full lg:aspect-auto"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ru-navy-deep/95 via-ru-navy-deep/70 via-55% to-transparent p-7 pt-20 text-white">
        <span className="block font-ru-display text-[1.5rem] leading-snug">
          <span className="ru-hoverline">{member.name}</span>
        </span>
        <span className="mt-0.5 block text-ru-gold">{roleOf(member)}</span>
      </span>
    </Link>
  );
}
