/** What the dashboard reads. Unlike the public pages it is never served from a cache. */
import "server-only";
import { cache } from "react";
import { clean, cleanLines, cleanNotice, personName, summary } from "../format";
import { textOf } from "../html";
import { ApiError, api } from "./api";
import type { AdminMember, AdminNotice, MemberInput, NoticeKind, Waiting } from "./types";

const array = (value: any): any[] => (Array.isArray(value) ? value : []);
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const photo = (value: unknown) =>
  /^https?:\/\//i.test(text(value)) && !/default-avatar|placeholder/i.test(text(value))
    ? text(value).replace(/^http:\/\/(api\.researchustad\.org)/i, "https://$1")
    : "";

/** A list that cannot be loaded says so on the page instead of looking empty. */
export type Loaded<T> = { items: T[]; error?: string };

async function load<T>(read: () => Promise<T[]>): Promise<Loaded<T>> {
  try {
    return { items: await read() };
  } catch (error) {
    if (error instanceof ApiError) return { items: [], error: error.message };
    throw error;
  }
}

const toMember = (member: any): AdminMember => ({
  id: String(member._id),
  name: personName(member.fullName) || "No name",
  email: clean(member.email),
  phone: clean(member.contactNo),
  designation: clean(member.designation) || "Member",
  title: clean(member.shortBio),
  photo: photo(member.image) || undefined,
  role: String(member.role ?? "user"),
  order: typeof member.order === "number" ? member.order : undefined,
  institution: [member.current?.inst_designation, member.current?.institution].map(clean).filter(Boolean).join(", "),
  paperCount: array(member.publications).length,
});

const newest = (a: any, b: any) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""));

const readMembers = cache(async () => array(await api("/users/research-members")));

export const getAdminMembers = () => load(async () => (await readMembers()).map(toMember));

/** Every field of one profile, as it was typed. */
export async function getMemberForEdit(id: string): Promise<{ member: AdminMember; input: MemberInput } | null> {
  if (!/^[0-9a-f]{24}$/i.test(id)) return null;
  const raw = (await readMembers()).find((item) => String(item._id) === id);
  if (!raw) return null;
  const study = raw.CurrentInstitutionAcademic ?? {};
  return {
    member: toMember(raw),
    input: {
      fullName: text(raw.fullName),
      designation: text(raw.designation),
      image: photo(raw.image),
      contactNo: text(raw.contactNo),
      shortBio: text(raw.shortBio),
      aboutYourSelf: text(raw.aboutYourSelf),
      citations: Number(raw.citations) || 0,
      current: {
        inst_designation: text(raw.current?.inst_designation),
        department: text(raw.current?.department),
        institution: text(raw.current?.institution),
      },
      CurrentInstitutionAcademic: {
        degree: text(study.degree),
        department: text(study.department),
        institution: text(study.institution),
        status: study.status === "Completed" ? "Completed" : "Ongoing",
      },
      // The public profile shows both lists as one
      expertise: [...new Set([...array(raw.expertise), ...array(raw.research)].map(text).filter(Boolean))],
      awards: array(raw.awards).map(text).filter(Boolean),
      conferences: array(raw.conferences).map((item) => ({
        name: text(item?.name),
        role: text(item?.role),
        topic: text(item?.topic),
      })),
      socialLinks: Object.fromEntries(
        ["google_scholar", "orcid", "researchgate", "linkedin", "portfolio"].map((key) => [key, text(raw.socialLinks?.[key])])
      ),
    },
  };
}

const noticePath: Record<NoticeKind, string> = {
  achievements: "/achievement",
  conferences: "/international-conference",
};

export const getAdminNotices = (kind: NoticeKind) =>
  load<AdminNotice>(async () =>
    array(await api(noticePath[kind])).map((item) => ({
      id: String(item._id),
      title: clean(cleanNotice(item.title)) || "No title",
      description: cleanLines(item.description),
      image: photo(item.imageUrl),
      created: item.createdAt,
    }))
  );

export const getMe = cache(async () => {
  try {
    const user = await api("/users/me");
    return user
      ? {
          name: personName(user.fullName),
          photo: photo(user.image) || undefined,
          designation: clean(user.designation),
          institution: clean(user.current?.institution),
        }
      : null;
  } catch (error) {
    if (error instanceof ApiError) return null;
    throw error;
  }
});

/* ── Overview ───────────────────────────────────────────── */

const waitingPaper = (paper: any): Waiting => ({
  id: String(paper._id),
  kind: "paper",
  title: clean(paper.title),
  by: personName(paper.user?.fullName),
  about: [clean(paper.journal), Number(paper.year) || ""].filter(Boolean).join(", "),
  text: cleanLines(paper.abstract),
  link: /^https?:\/\//i.test(text(paper.visitLink)) ? text(paper.visitLink) : undefined,
});

const waitingBlog = (post: any): Waiting => ({
  id: String(post._id),
  kind: "blog",
  title: clean(post.title),
  by: personName(post.author?.fullName),
  about: clean(post.category?.name),
  text: summary(textOf(String(post.content ?? "")), 1200),
});

export async function getOverview() {
  const [members, papers, pending, posts, courses, events, achievements, conferences] = await Promise.all([
    load(readMembers),
    load(async () => array(await api("/paper/all"))),
    load(async () => array(await api("/paper/onging"))),
    load(async () => array((await api("/blog/admin/all"))?.blogs)),
    load(async () => array(await api("/course"))),
    load(async () => array(await api("/event"))),
    getAdminNotices("achievements"),
    getAdminNotices("conferences"),
  ]);
  const count = (list: Loaded<unknown>) => (list.error ? null : list.items.length);
  const years = new Map<number, number>();
  for (const paper of papers.items) {
    const year = Number(paper.year);
    if (year > 1990) years.set(year, (years.get(year) ?? 0) + 1);
  }
  const last = Math.max(...years.keys(), 0);
  return {
    counts: {
      members: count(members),
      papers: count(papers),
      posts: posts.error ? null : posts.items.filter((post) => post.status === "approved").length,
      courses: count(courses),
      events: count(events),
      achievements: count(achievements),
      conferences: count(conferences),
    },
    waiting: [
      ...pending.items.sort(newest).map(waitingPaper),
      ...posts.items.filter((post) => post.status === "pending").sort(newest).map(waitingBlog),
    ],
    waitingError: pending.error || posts.error,
    perYear: last ? Array.from({ length: 8 }, (_, index) => last - 7 + index).map((year) => ({ year, papers: years.get(year) ?? 0 })) : [],
    newMembers: [...members.items].sort(newest).slice(0, 5).map((member) => ({ ...toMember(member), joined: member.createdAt as string })),
  };
}
