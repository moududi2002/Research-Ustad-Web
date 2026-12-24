"use client";

import type { AdminMember } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import { groupByRole } from "@/lib/people";
import { ArrowUpDown, ChevronRight, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import OrderBar from "../OrderBar";
import SortableList, { inOrderOf } from "../SortableList";
import Thumb from "../Thumb";
import { actionClass, PageTitle } from "../ui";

export default function MemberManager({ members }: { members: AdminMember[] }) {
  const [arranging, setArranging] = useState(false);
  const saved = useMemo(() => groupByRole(members), [members]);

  return (
    <>
      <PageTitle
        title="Team members"
        text={arranging ? "This is the order of the People page. Members are arranged inside their own role." : `${plural(members.length, "person", "people")} on the website.`}
      >
        {!arranging && (
          <>
            <button type="button" onClick={() => setArranging(true)} className={actionClass("line")}>
              <ArrowUpDown aria-hidden className="size-4.5" />
              Rearrange
            </button>
            <Link href="/admin/dashboard/members/new" className={actionClass("navy")}>
              <Plus aria-hidden className="size-4.5" />
              Add member
            </Link>
          </>
        )}
      </PageTitle>
      {arranging ? <Arrange groups={saved} onDone={() => setArranging(false)} /> : <List groups={saved} />}
    </>
  );
}

type Groups = ReturnType<typeof groupByRole<AdminMember>>;

function Arrange({ groups: saved, onDone }: { groups: Groups; onDone: () => void }) {
  /** The ids of each group that was changed here. */
  const [chosen, setChosen] = useState<Record<string, string[]>>({});
  const groups = saved.map((group) => (chosen[group.key] ? { ...group, members: inOrderOf(group.members, chosen[group.key]) } : group));
  const ids = groups.flatMap((group) => group.members.map((member) => member.id));
  const changed = ids.join() !== saved.flatMap((group) => group.members.map((member) => member.id)).join();

  return (
    <>
      <div className="space-y-9">
        {groups.map((group) => (
          <section key={group.key}>
            <h2 className="mb-3 text-[1.0625rem] font-bold text-ru-navy">
              {group.many} <span className="font-normal text-ru-muted">{group.members.length}</span>
            </h2>
            <SortableList
              items={group.members}
              nameOf={(member) => member.name}
              onOrder={(next) => setChosen((all) => ({ ...all, [group.key]: next.map((member) => member.id) }))}
            >
              {(member) => (
                <span className="flex items-center gap-3.5">
                  <Thumb src={member.photo} name={member.name} className="size-11" />
                  <span className="min-w-0 leading-snug">
                    <span className="block font-semibold text-ru-navy">{member.name}</span>
                    <span className="line-clamp-1 text-[0.875rem] text-ru-muted">{member.title || member.institution}</span>
                  </span>
                </span>
              )}
            </SortableList>
          </section>
        ))}
      </div>
      <OrderBar list="members" ids={ids} changed={changed} onDone={onDone} />
    </>
  );
}

function List({ groups }: { groups: Groups }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = groups
    .filter((group) => !role || group.key === role)
    .map((group) => ({
      ...group,
      members: group.members.filter((member) => {
        const text = [member.name, member.email, member.designation, member.title, member.institution].join(" ").toLowerCase();
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((group) => group.members.length > 0);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_15rem]">
        <label className="relative block">
          <span className="sr-only">Search members by name, email or institution</span>
          <Search aria-hidden className="absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ru-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, email or institution"
            className="ru-field-box pl-11"
          />
        </label>
        <label>
          <span className="sr-only">Show one role only</span>
          <select value={role} onChange={(event) => setRole(event.target.value)} className="ru-field-box">
            <option value="">Every role</option>
            {groups.map((group) => (
              <option key={group.key} value={group.key}>
                {group.many} ({group.members.length})
              </option>
            ))}
          </select>
        </label>
      </div>

      {shown.length === 0 && (
        <p role="status" className="mt-6 border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
          No member matches this search.
        </p>
      )}
      {shown.map((group) => (
        <section key={group.key} className="mt-8">
          <h2 className="mb-3 text-[1.0625rem] font-bold text-ru-navy">
            {group.many} <span className="font-normal text-ru-muted">{group.members.length}</span>
          </h2>
          <ul className="border-x border-t border-ru-line bg-white">
            {group.members.map((member) => (
              <li key={member.id} className="border-b border-ru-line">
                <Link
                  href={`/admin/dashboard/members/${member.id}`}
                  className="group flex items-center gap-4 px-4 py-3 transition-colors hover:bg-[#f7faff] sm:px-5"
                >
                  <Thumb src={member.photo} name={member.name} />
                  <span className="grid min-w-0 flex-1 items-center gap-x-6 leading-snug md:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_6rem]">
                    <span className="min-w-0">
                      <span className="font-semibold text-ru-navy">{member.name}</span>
                      {member.role !== "user" && <Tag className="ml-2.5">Admin</Tag>}
                      {member.title && <span className="line-clamp-1 text-[0.9375rem] text-ru-muted">{member.title}</span>}
                    </span>
                    <span className="line-clamp-2 text-[0.9375rem] text-ru-muted max-md:line-clamp-1">{member.institution || "No institution yet"}</span>
                    <span className="text-[0.9375rem] tabular-nums text-ru-muted max-md:hidden">{plural(member.paperCount, "paper")}</span>
                  </span>
                  <ChevronRight aria-hidden className="size-5 shrink-0 text-[#7f8fa9] transition-transform group-hover:translate-x-1 group-hover:text-ru-navy" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

const Tag = ({ children, className }: { children: string; className?: string }) => (
  <span className={cn("inline-block bg-ru-gold-wash px-2 py-0.5 align-[0.05em] text-[0.8125rem] font-semibold leading-snug text-ru-gold-ink", className)}>
    {children}
  </span>
);
