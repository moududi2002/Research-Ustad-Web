import type { Member } from "./types";

export const roles = [
  { key: "Team Lead", many: "Team leads" },
  { key: "Advisor", many: "Advisors" },
  { key: "Mentor", many: "Mentors" },
  { key: "Research Associate", many: "Research associates" },
  { key: "Junior Researcher", many: "Junior researchers" },
];

const executive = /\b(founder|ceo|coo|chief)\b/i;

/** Officers are the members whose short bio in the dashboard names an executive role; the founder comes first. */
export const officersOf = (members: Member[]) =>
  members
    .filter((member) => executive.test(member.title))
    .sort((a, b) => Number(/founder|ceo/i.test(b.title)) - Number(/founder|ceo/i.test(a.title)));

export const roleOf = (member: Member) => (executive.test(member.title) ? member.title : member.designation);

/** Members grouped in the order above; roles added later in the dashboard follow at the end. */
export function groupByRole(members: Member[]) {
  const extra = [...new Set(members.map((member) => member.designation))].filter(
    (name) => !roles.some((role) => role.key === name)
  );
  const officers = officersOf(members);
  return [...roles, ...extra.map((name) => ({ key: name, many: name }))]
    .map((role) => {
      const group = members.filter((member) => member.designation === role.key);
      return { ...role, members: [...officers.filter((m) => group.includes(m)), ...group.filter((m) => !officers.includes(m))] };
    })
    .filter((role) => role.members.length > 0);
}
