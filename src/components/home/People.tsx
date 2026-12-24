import Portrait from "@/components/ui/Portrait";
import { Heading, Wrap } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { groupByRole, officersOf, roleOf } from "@/lib/people";
import { cn } from "@/lib/cn";
import type { Member } from "@/lib/types";
import Link from "next/link";

/** A portrait with the name set over its foot. */
function Tile({ member, large = false }: { member: Member; large?: boolean }) {
  return (
    <Link href={`/team-members/${member.id}`} className="ru-dark group relative block size-full overflow-hidden bg-ru-navy">
      <Portrait
        src={member.photo}
        name={member.name}
        sizes={large ? "(max-width: 640px) 92vw, 430px" : "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 215px"}
        className={cn("size-full", large ? "aspect-[4/5] lg:aspect-auto" : "aspect-[4/5]")}
      />
      <span
        className={cn(
          "absolute inset-x-0 bottom-0 bg-linear-to-t from-ru-navy-deep/95 via-ru-navy-deep/70 via-55% to-transparent text-white",
          large ? "p-7 pt-20" : "p-3.5 pt-9 sm:p-4 sm:pt-10"
        )}
      >
        <span className={cn("block leading-snug", large ? "font-ru-display text-[1.5rem]" : "text-[0.9375rem] font-semibold")}>
          <span className="ru-hoverline">{member.name}</span>
        </span>
        <span className={cn("mt-0.5 block leading-snug text-ru-gold", large ? "text-[1rem]" : "text-[0.8125rem]")}>
          {roleOf(member)}
        </span>
      </span>
    </Link>
  );
}

export default function People({ members }: { members: Member[] }) {
  if (members.length === 0) return null;

  const [first, second] = officersOf(members);
  const scholars = members
    .filter((m) => m !== first && m !== second && m.photo && ["Advisor", "Mentor"].includes(m.designation))
    .sort((a, b) => Number(!!b.institution) - Number(!!a.institution));
  const others = [...(second ? [second] : []), ...scholars].slice(0, 10);

  return (
    <section id="team" className="bg-ru-mist py-20 lg:py-28">
      <Wrap>
        <Heading link={{ name: "Everyone at Research Ustad", href: "/team-members" }}>
          Scholars who teach what they practise.
        </Heading>

        <Reveal className="mt-10 lg:mt-14">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 lg:gap-4">
            {first && (
              <>
                <div className="col-span-full sm:col-span-3 lg:relative lg:col-span-2 lg:row-span-2">
                  <div className="lg:absolute lg:inset-0">
                    <Tile member={first} large />
                  </div>
                </div>
                <blockquote className="col-span-full flex flex-col justify-center bg-ru-gold p-7 text-ru-navy-deep sm:col-span-3 sm:p-8 lg:col-span-2 lg:row-span-2 lg:p-9">
                  <p className="font-ru-display text-[clamp(1.25rem,1.05rem+0.75vw,1.65rem)] leading-[1.5] tracking-[-0.015em]">
                    “We believe that talent exists everywhere, but access to quality
                    research guidance and opportunities is not always equal.”
                  </p>
                  <footer className="mt-6 font-semibold">{first.name}</footer>
                </blockquote>
              </>
            )}
            {others.map((member, index) => (
              <div key={member.id} className={cn("sm:col-span-2 lg:col-span-1", index > 5 && "max-sm:hidden", index > 8 && "sm:max-lg:hidden")}>
                <Tile member={member} />
              </div>
            ))}
          </div>
        </Reveal>

        <ul className="mt-9 flex flex-wrap gap-x-10 gap-y-2">
          {groupByRole(members).map((role) => (
            <li key={role.key} className="text-ru-muted">
              <span className="mr-2 font-ru-display text-[1.375rem] text-ru-navy">{role.members.length}</span>
              {role.members.length === 1 ? role.key : role.many}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
