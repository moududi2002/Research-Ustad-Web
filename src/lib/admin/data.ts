/** What the dashboard reads. Unlike the public pages it is never served from a cache. */
import "server-only";
import { cache } from "react";
import { describeCourses } from "../data";
import { clean, cleanLines, cleanNotice, eventStatus, formatDateRange, formatFee, personName, plural, summary } from "../format";
import { safeHtml, textOf } from "../html";
import { getProgrammes, programmeOf } from "../workshop";
import { ApiError, api } from "./api";
import { linesOf } from "./agenda";
import { toField } from "./dates";
import type {
  AdminItem,
  AdminMember,
  AdminNotice,
  AdminPaper,
  AdminPost,
  Candidate,
  Category,
  ChosenPerson,
  CourseInput,
  EventInput,
  MemberInput,
  NoticeKind,
  PaperInput,
  PostInput,
  Waiting,
} from "./types";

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

/** Every field of a profile, as it was typed. */
function toInput(raw: any): MemberInput {
  const study = raw.CurrentInstitutionAcademic ?? {};
  return {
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
  };
}

export async function getMemberForEdit(id: string): Promise<{ member: AdminMember; input: MemberInput } | null> {
  if (!/^[0-9a-f]{24}$/i.test(id)) return null;
  const raw = (await readMembers()).find((item) => String(item._id) === id);
  return raw ? { member: toMember(raw), input: toInput(raw) } : null;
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

/** The signed-in person's own record, with the papers they are an author of. */
const readMe = cache(async () => {
  try {
    return await api("/users/me");
  } catch (error) {
    if (error instanceof ApiError) return null;
    throw error;
  }
});

export async function getMe() {
  const user = await readMe();
  return user
    ? {
        name: personName(user.fullName),
        photo: photo(user.image) || undefined,
        designation: clean(user.designation),
        institution: clean(user.current?.institution),
      }
    : null;
}

export async function getOwnProfile() {
  const user = await readMe();
  return user ? toInput(user) : null;
}

/* ── Teachers and speakers ──────────────────────────────── */

/** Everybody on the team, in the order of the People page. */
export const getCandidates = async (): Promise<Candidate[]> =>
  (await getAdminMembers()).items.map((member) => ({
    key: member.id,
    name: member.name,
    photo: member.photo,
    about: member.title || member.designation,
    memberId: member.id,
  }));

const chosen = (people: any, about: string): ChosenPerson[] =>
  array(people)
    .map((person) => ({
      name: clean(person?.name),
      imageUrl: photo(person?.imageUrl),
      about: text(person?.[about]),
      memberId: person?.memberId ? String(person.memberId) : undefined,
      experience: person?.experience ? String(person.experience) : undefined,
    }))
    .filter((person) => person.name);

/* ── Courses ────────────────────────────────────────────── */

const readCourses = cache(async () => array(await api("/course")));

export const getAdminCourses = () =>
  load<AdminItem>(async () => {
    const [raw, programmes] = await Promise.all([readCourses(), getProgrammes(true)]);
    const pages = describeCourses(raw, programmes);
    return raw.map((course, index) => {
      const page = pages[index];
      const programme = programmeOf(course, programmes);
      return {
        id: String(course._id),
        title: clean(course.title) || "No title",
        image: photo(course.imageUrl),
        facts: [
          clean(course.category?.name).replace(/^./, (letter) => letter.toUpperCase()),
          page.fee,
          page.students ? plural(page.students, "student") : "",
          programme ? `Workshop site: ${programme.batch}` : "",
        ].filter(Boolean),
        state: page.enrolment,
        active: page.open,
      };
    });
  });

const list = (value: unknown) => array(value).map(text).filter((item) => item && !/^n\/?a$/i.test(item));
const amount = (value: unknown) => (Number(value) > 0 ? String(Number(value)) : "");

export async function getCourseForEdit(id: string) {
  const [courses, programmes] = await Promise.all([readCourses(), getProgrammes(true)]);
  const raw = courses.find((item) => String(item._id) === id);
  if (!raw) return null;
  const input: CourseInput = {
    title: text(raw.title),
    category: raw.category?._id ? String(raw.category._id) : "",
    description: text(raw.description),
    imageUrl: photo(raw.imageUrl),
    workshopKey: programmeOf(raw, programmes)?.key ?? text(raw.workshopKey),
    isFree: raw.isFree === true,
    fee: amount(raw.fee),
    startDate: toField(raw.startDate),
    deadline: toField(raw.deadline),
    enrolment: typeof raw.enrolmentOpen === "boolean" ? (raw.enrolmentOpen ? "open" : "closed") : "dates",
    completed: raw.status === "completed",
    enrollLink: text(raw.enrollLink),
    students: amount(raw.enrolled),
    capacity: amount(raw.capacity),
    duration: text(raw.duration),
    language: text(raw.language),
    level: text(raw.level),
    location: raw.location === "Offline" ? "Offline" : "Online",
    offlineLocation: text(raw.offlineLocation),
    certificate: raw.certificate === true,
    lifetimeAccess: raw.lifetimeAccess === true,
    outcomes: list(raw.whatYouWillLearn),
    requirements: list(raw.requirements),
    teachers: chosen(raw.instructors, "specialization"),
  };
  return { input, curriculum: textOf(raw.curriculum) };
}

export const getCategories = () =>
  load<Category>(async () => {
    const [categories, courses] = await Promise.all([api("/category"), readCourses()]);
    return array(categories).map((item) => ({
      id: String(item._id),
      name: clean(item.name),
      count: courses.filter((course) => String(course.category?._id) === String(item._id)).length,
    }));
  });

/** What the course form can choose from. `id` is the course being edited, whose own programme is not "used". */
export async function getCourseLists(id?: string) {
  const [programmes, courses, categories, candidates] = await Promise.all([getProgrammes(true), readCourses(), getCategories(), getCandidates()]);
  return {
    programmes,
    used: courses.filter((course) => String(course._id) !== id).flatMap((course) => programmeOf(course, programmes)?.key ?? []),
    categories: categories.items,
    candidates,
  };
}

/* ── Events ─────────────────────────────────────────────── */

const readEvents = cache(async () => array(await api("/event")));
const eventStates = { upcoming: "Upcoming", ongoing: "Happening now", finished: "Ended" };

export const getAdminEvents = () =>
  load<AdminItem>(async () =>
    (await readEvents()).map((event) => {
      const status = eventStatus(event);
      return {
        id: String(event._id),
        title: clean(event.title) || "No title",
        image: photo(event.imageUrl),
        facts: [formatDateRange(event.startDate, event.endDate) || "No date yet", clean(event.location), formatFee(event.registrationFee)].filter(Boolean),
        state: eventStates[status],
        active: status !== "finished",
      };
    })
  );

export async function getEventForEdit(id: string): Promise<EventInput | null> {
  const raw = (await readEvents()).find((item) => String(item._id) === id);
  if (!raw) return null;
  return {
    title: text(raw.title),
    description: text(raw.description),
    imageUrl: photo(raw.imageUrl),
    startDate: toField(raw.startDate, true),
    endDate: toField(raw.endDate, true),
    location: text(raw.location),
    registrationLink: text(raw.registrationLink),
    fee: amount(raw.registrationFee),
    capacity: amount(raw.maxAttendees),
    agenda: linesOf(raw.agenda),
    speakers: chosen(raw.speakers, "bio"),
  };
}

/* ── Papers ─────────────────────────────────────────────── */

const venueOf = (paper: any) => {
  const name = clean(paper.journal);
  return /^(n\s*\/?\s*a|none|nil|-+)\.?$/i.test(name) ? "" : name;
};
const typeOf = (paper: any): AdminPaper["type"] =>
  paper.paperType === "conference" || paper.paperType === "book chapter" ? paper.paperType : "journal";

const toPaper = (paper: any): AdminPaper => ({
  id: String(paper._id),
  title: clean(paper.title) || "No title",
  year: Number(paper.year) || 0,
  venue: venueOf(paper),
  type: typeOf(paper),
  ongoing: paper.status !== "published",
  state: paper.isApproved === false ? "pending" : "approved",
  by: personName(paper.user?.fullName),
  authors: array(paper.authors).map((author) => personName(author?.user?.fullName || author?.name)).filter(Boolean),
});

/** For an admin every paper, for a member the ones they added. Newest year first. */
const readPapers = cache(async (all: boolean) => {
  const lists = all ? await Promise.all([api("/paper/all"), api("/paper/onging")]) : [await api("/paper/personalPaper")];
  return lists.flatMap(array).sort((a, b) => Number(b.year) - Number(a.year) || newest(a, b));
});

export const getPapers = (all: boolean) => load(async () => (await readPapers(all)).map(toPaper));

export async function getPaperForEdit(id: string, all: boolean) {
  const raw = (await readPapers(all)).find((item) => String(item._id) === id);
  if (!raw) return null;
  const input: PaperInput = {
    title: text(raw.title),
    year: String(raw.year ?? ""),
    type: typeOf(raw),
    ongoing: raw.status !== "published",
    venue: venueOf(raw) && text(raw.journal),
    link: text(raw.visitLink),
    rank: /^q[1-4]$/i.test(text(raw.journalRank)) ? text(raw.journalRank).toUpperCase() : "",
    abstract: text(raw.abstract),
    keywords: list(raw.keywords),
    researchArea: text(raw.researchArea),
    volume: text(raw.volume),
    impactFactor: amount(raw.impactFactor),
    citations: amount(raw.citations),
    funding: text(raw.funding),
    authors: array(raw.authors)
      .map((author, index) => ({
        id: `${index}`,
        name: personName(author?.user?.fullName || author?.name),
        memberId: author?.user?._id ? String(author.user._id) : undefined,
        role: text(author?.role) || "Author",
      }))
      .filter((author) => author.name),
  };
  return { input, paper: toPaper(raw) };
}

/* ── Blog ───────────────────────────────────────────────── */

const readPosts = cache(async (all: boolean) => array((await api(all ? "/blog/admin/all" : "/blog/author"))?.blogs).sort(newest));

const toPost = (post: any): AdminPost => ({
  id: String(post._id),
  title: clean(post.title) || "No title",
  image: photo(post.imageUrl),
  category: clean(post.category?.name),
  date: post.publishedDate || post.createdAt,
  by: personName(post.author?.fullName),
  state: post.status === "approved" || post.status === "rejected" ? post.status : "pending",
});

export const getPosts = (all: boolean) => load(async () => (await readPosts(all)).map(toPost));

export async function getPostForEdit(id: string, all: boolean) {
  const raw = (await readPosts(all)).find((item) => String(item._id) === id);
  if (!raw) return null;
  const input: PostInput = {
    title: text(raw.title),
    category: raw.category?._id ? String(raw.category._id) : "",
    imageUrl: photo(raw.imageUrl),
    date: toField(raw.publishedDate || raw.createdAt),
    content: safeHtml(raw.content),
  };
  return { input, post: toPost(raw) };
}

export const getBlogCategories = () =>
  load<Category>(async () =>
    array(await api("/blog-category")).map((item) => ({ id: String(item._id), name: clean(item.name), count: Number(item.blogCount) || 0 }))
  );

/* ── Overview ───────────────────────────────────────────── */

/** What a member sees first: their own work, and what their profile still lacks. */
export async function getOwnOverview() {
  const [me, papers, posts] = await Promise.all([readMe(), getPapers(false), getPosts(false)]);
  const input = me && toInput(me);
  const missing = input
    ? [
        !input.image && "a photo",
        !input.current.institution && !input.CurrentInstitutionAcademic.institution && "your institution",
        !input.aboutYourSelf && "a short biography",
        input.expertise.length === 0 && "your research interests",
        !Object.values(input.socialLinks).some(Boolean) && "a link, such as Google Scholar",
      ].filter((item): item is string => !!item)
    : [];
  return {
    name: personName(me?.fullName),
    /** Approved papers on which this member is an author, whoever added them. */
    authored: array(me?.publications)
      .filter((paper) => paper && typeof paper === "object" && paper.isApproved !== false)
      .map((paper) => ({ id: String(paper._id), title: clean(paper.title), venue: venueOf(paper), year: Number(paper.year) || 0 }))
      .sort((a, b) => b.year - a.year),
    citations: Number(me?.citations) || 0,
    papers,
    posts,
    missing,
  };
}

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
    load(readCourses),
    load(readEvents),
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
