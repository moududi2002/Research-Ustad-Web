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

const place = (member: Placed) => member.order ?? Number.MAX_SAFE_INTEGER;
const rank = ({ title }: Placed) => (/founder|ceo/i.test(title) ? 0 : executive.test(title) ? 1 : 2);

export const roleOf = (member: Member) => (executive.test(member.title) ? member.title : member.designation);

/** A name without titles, dots and capitals, to recognise the same person written in two ways. */
export const plainName = (name: string) =>
  name.toLowerCase().replace(/\b(dr|md|mst|prof|sk)\b\.?/g, "").replace(/[^\p{L}]+/gu, " ").trim();

type Placed = Pick<Member, "designation" | "title" | "order">;

/** Members grouped in the order above; roles added later in the dashboard follow at the end. */
export function groupByRole<T extends Placed>(members: T[]) {
  const extra = [...new Set(members.map((member) => member.designation))].filter(
    (name) => !roles.some((role) => role.key === name)
  );
  return [...roles, ...extra.map((name) => ({ key: name, many: name }))]
    .map((role) => {
      // The order set in the dashboard; until there is one, officers come first
      const group = members.filter((member) => member.designation === role.key);
      return { ...role, members: group.sort((a, b) => place(a) - place(b) || rank(a) - rank(b)) };
    })
    .filter((role) => role.members.length > 0);
}
