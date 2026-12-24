"use client";

import { EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import { groupByRole } from "@/lib/people";
import type { Member } from "@/lib/types";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import MemberCard from "./MemberCard";

export default function Directory({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const all = useMemo(() => groupByRole(members), [members]);

  const groups = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return all
      .filter((group) => !role || group.key === role)
      .map((group) => ({
        ...group,
        members: group.members.filter((member) => {
          const text = [member.name, member.designation, member.title, member.institution, member.department, ...member.interests]
            .join(" ")
            .toLowerCase();
          return words.every((word) => text.includes(word));
        }),
      }))
      .filter((group) => group.members.length > 0);
  }, [all, query, role]);
  const total = groups.reduce((sum, group) => sum + group.members.length, 0);

  if (members.length === 0) return <EmptyNote title="No members to show right now." />;

  return (
    <div>
      <div className="grid gap-x-14 gap-y-6 lg:grid-cols-12 lg:items-end">
        <label className="relative block lg:col-span-5">
          <span className="sr-only">Search members by name, institution or interest</span>
          <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ru-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, institution or interest"
            className="ru-field-box min-h-14 pl-12 text-[1.0625rem]"
          />
        </label>
        <div role="group" aria-label="Filter by role" className="flex flex-wrap gap-x-7 gap-y-1 lg:col-span-7 lg:justify-end">
          {[{ key: "", many: "Everyone", members }, ...all].map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={role === item.key}
              onClick={() => setRole(item.key)}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors",
                role === item.key ? "border-ru-rose text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {item.many} <span className="font-normal text-ru-muted">{item.members.length}</span>
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {plural(total, "member")} shown
      </p>

      {groups.map((group) => (
        <section key={group.key} aria-label={group.many} className="mt-16 grid gap-x-12 gap-y-7 border-t-2 border-ru-navy pt-6 lg:mt-20 lg:grid-cols-12">
          <h2 className="ru-h3 text-ru-navy lg:col-span-2">
            <span className="lg:sticky lg:top-28">{group.many}</span>
          </h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:col-span-10 lg:grid-cols-5 lg:gap-x-6">
            {group.members.map((member) => (
              <li key={member.id}>
                <MemberCard member={member} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && (
        <p className="mt-16 border-y border-ru-line py-12 text-ru-muted">
          Nobody matches that search. Try a shorter name or choose Everyone.
        </p>
      )}
    </div>
  );
}
