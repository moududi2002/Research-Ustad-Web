import Portrait from "@/components/ui/Portrait";
import { roleOf } from "@/lib/people";
import type { Member } from "@/lib/types";
import Link from "next/link";

export default function MemberCard({ member }: { member: Member }) {
  return (
    <Link href={`/team-members/${member.id}`} className="group block">
      <Portrait
        src={member.photo}
        name={member.name}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 230px"
      />
      <span className="mt-4 block font-semibold leading-snug text-ru-navy">
        <span className="ru-hoverline">{member.name}</span>
      </span>
      <span className="mt-1 block text-[0.9375rem] leading-snug text-ru-rose-ink">{roleOf(member)}</span>
      {member.institution && (
        <span className="mt-1 text-[0.875rem] leading-snug text-ru-muted line-clamp-2">{member.institution}</span>
      )}
    </Link>
  );
}
