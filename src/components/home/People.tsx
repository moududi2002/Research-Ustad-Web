import { groupByRole, officersOf } from "@/lib/people";
import type { Member } from "@/lib/types";
import Link from "next/link";
import { MoreLink, Section } from "@/components/ui/primitives";
import Portrait from "@/components/ui/Portrait";
import Reveal from "@/components/ui/Reveal";

export default function People({ members }: { members: Member[] }) {
  if (members.length === 0) return null;

  const officers = officersOf(members).slice(0, 2);
  const [first, second] = officers;
  const scholars = members
    .filter((m) => !officers.includes(m) && ["Advisor", "Mentor"].includes(m.designation))
    .sort((a, b) => Number(!!b.photo) - Number(!!a.photo) || Number(!!b.institution) - Number(!!a.institution))
    .slice(0, 9);

  return (
    <Section number="03" name="People" id="team">
      <h2 className="ru-h2 max-w-[24ch] text-ru-navy">
        Scholars who teach what they practise.
      </h2>

      {first && (
        <Reveal className="mt-12 lg:mt-16">
          <div className="grid lg:grid-cols-10 lg:items-end">
            <Link
              href={`/team-members/${first.id}`}
              className="group relative block overflow-hidden lg:col-span-4 lg:col-start-1 lg:row-start-1"
            >
              <Portrait src={first.photo} name={first.name} sizes="(max-width: 1024px) 92vw, 430px" />
            </Link>
            {/* The caption block overlaps the portrait on wide screens */}
            <blockquote className="ru-dark relative bg-ru-navy p-7 text-white sm:p-10 lg:col-span-6 lg:col-start-5 lg:row-start-1 lg:-ml-10 lg:mb-12 lg:p-12">
              <p className="font-ru-display text-[clamp(1.25rem,1.1rem+0.9vw,1.75rem)] leading-[1.5] tracking-[-0.015em]">
                “We believe that talent exists everywhere, but access to quality
                research guidance and opportunities is not always equal.”
              </p>
              <footer className="mt-7">
                <Link href={`/team-members/${first.id}`} className="ru-link font-semibold">
                  {first.name}
                </Link>
                <span className="block text-[0.9375rem] text-white/75">{first.title}</span>
              </footer>
            </blockquote>
          </div>
        </Reveal>
      )}

      <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:mt-20 lg:grid-cols-5 lg:gap-x-6">
        {[...(second ? [second] : []), ...scholars].slice(0, 10).map((member) => (
          <li key={member.id}>
            <Link href={`/team-members/${member.id}`} className="group block">
              <Portrait src={member.photo} name={member.name} sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 210px" />
              <span className="mt-4 block font-semibold leading-snug text-ru-navy">
                <span className="ru-hoverline">{member.name}</span>
              </span>
              <span className="mt-1 block text-[0.9375rem] leading-snug text-ru-rose-ink">
                {member === second ? member.title : member.designation}
              </span>
              {member.institution && (
                <span className="mt-1 text-[0.875rem] leading-snug text-ru-muted line-clamp-2">
                  {member.institution}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col gap-x-14 gap-y-6 border-t-2 border-ru-navy pt-6 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-x-9 gap-y-2">
          {groupByRole(members).map((role) => (
            <li key={role.key} className="text-ru-muted">
              <span className="mr-2 font-ru-display text-[1.25rem] text-ru-navy">{role.members.length}</span>
              {role.members.length === 1 ? role.key : role.many}
            </li>
          ))}
        </ul>
        <MoreLink href="/team-members" className="shrink-0 text-ru-navy">
          Everyone at Research Ustad
        </MoreLink>
      </div>
    </Section>
  );
}
