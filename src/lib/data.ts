/**
 * Everything the public pages read from the backend.
 *
 * Only the existing public GET endpoints are called, exactly as they are.
 * Each loader passes on just the fields a page shows, so phone numbers and
 * other private fields in a response never reach the browser.
 */
import "server-only";
import { cache } from "react";
import { API_URL } from "./config";
import { clean, cleanLines, cleanNotice, formatDate, formatFee, personName } from "./format";
import { safeHtml, textOf } from "./html";
import { roleOf } from "./people";
import { fieldsOf } from "./researchAreas";
import { paperCode, paperSlug, slugOf } from "./slug";
import { getProgrammes, programmeOf } from "./workshop";
import type {
  Course,
  CourseDetail,
  EventDetail,
  EventItem,
  Member,
  MemberDetail,
  Notice,
  Paper,
  PaperDetail,
  Person,
  Post,
  PostDetail,
  Programme,
} from "./types";

/** A change made in the dashboard shows on the site within this many seconds. */
const REFRESH_SECONDS = 60;

async function request(path: string) {
  return fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: REFRESH_SECONDS },
    signal: AbortSignal.timeout(15_000),
  });
}

/** For lists: an unreachable API gives an empty list, never a broken page. */
async function readList(path: string, pick: (data: any) => any = (data) => data): Promise<any[]> {
  try {
    const response = await request(path);
    if (!response.ok) throw new Error(`status ${response.status}`);
    const data = pick((await response.json())?.data);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Could not load ${path}:`, error instanceof Error ? error.message : error);
    return [];
  }
}

/** For one record: null means "does not exist"; an outage is thrown so the error page can offer a retry. */
async function readOne(path: string): Promise<any | null> {
  const response = await request(path);
  if (response.ok) return (await response.json())?.data ?? null;
  if (response.status < 500) return null;
  // The backend answers some malformed ids with a 500 and a cast/validation message.
  const body = await response.text().catch(() => "");
  if (/cast|invalid id|not found/i.test(body)) return null;
  throw new Error(`${path} answered ${response.status}`);
}

const array = (value: any): any[] => (Array.isArray(value) ? value : []);
const strings = (value: any): string[] => array(value).map(clean).filter(Boolean);
const webLink = (value: unknown): string | undefined => {
  const link = typeof value === "string" ? value.trim() : "";
  return /^https?:\/\/\S+$/i.test(link) ? link : undefined;
};

const image = (value: unknown): string | undefined => {
  if (typeof value !== "string" || /default-avatar|placeholder/i.test(value)) return undefined;
  const link = webLink(value);
  return link?.replace(/^http:\/\/(api\.researchustad\.org)/i, "https://$1");
};

/* ── Addresses ──────────────────────────────────────────── */

/**
 * The name or title of a record is its address: /team-members/abul-ala-moududi,
 * /course/research-foundation-course-2026. If two records share one, the older keeps it
 * and the next gets "-2". Ids start with their time of creation.
 */
function withSlugs<T extends { id: string }>(records: T[], nameOf: (record: T) => string): (T & { slug: string })[] {
  const slugs = new Map<string, string>();
  const taken = new Set<string>();
  for (const record of [...records].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    const base = slugOf(nameOf(record)) || record.id;
    let slug = base;
    for (let count = 2; taken.has(slug); count++) slug = `${base}-${count}`;
    taken.add(slug);
    slugs.set(record.id, slug);
  }
  return records.map((record) => ({ ...record, slug: slugs.get(record.id)! }));
}

/** Last change of a record, for the sitemap and search engines. */
const changed = (record: any): string | undefined => (Number.isNaN(Date.parse(record?.updatedAt)) ? undefined : record.updatedAt);

/** Finds a record by its address or, for links made before names were used, by its id. */
async function locate(key: string, records: { id: string; slug: string }[], path: string) {
  const wanted = key.toLowerCase();
  const isId = /^[0-9a-f]{24}$/.test(wanted);
  const listed = records.find((record) => (isId ? record.id : record.slug) === wanted);
  if (listed) return { id: listed.id, slug: listed.slug };
  if (isId) return { id: wanted, slug: wanted };
  // An empty list can also mean that the API is down; that is an outage, not a missing page
  if (records.length === 0 && !(await request(path)).ok) throw new Error(`${path} could not be loaded`);
  return null;
}

/* ── Papers ─────────────────────────────────────────────── */

/** "N/A", "NA" and the like are typed into the journal field when there is none yet. */
const venueOf = (paper: any) => {
  const name = clean(paper.journal);
  return /^(n\s*\/?\s*a|none|nil|-+)\.?$/i.test(name) ? "" : name;
};

/**
 * Abstracts are often pasted from a PDF, where every printed line ends in a
 * line break. Joins those lines again and drops a leading "Abstract" label.
 */
const abstractOf = (value: unknown) => {
  const text = cleanLines(value).replace(/^abstract\s*[—–:.-]\s*/i, "");
  const lines = text.split("\n");
  const pasted = lines.length >= 4 && lines.every((line) => line.length <= 120);
  return pasted ? text.replace(/([a-z])-\n(?=[a-z])/g, "$1").replace(/\s*\n\s*/g, " ") : text;
};

const toPaper = (paper: any): Paper => {
  const venue = venueOf(paper);
  const link = webLink(paper.visitLink);
  const rank = clean(paper.journalRank).toUpperCase();
  return {
    id: String(paper._id),
    slug: paperSlug(clean(paper.title), String(paper._id)),
    title: clean(paper.title) || "Untitled paper",
    year: Number(paper.year) || 0,
    venue,
    type: ["conference", "book chapter"].includes(paper.paperType) ? paper.paperType : "journal",
    status: clean(paper.status) || "published",
    // A ranking belongs to a journal, so it needs one
    rank: venue && /^Q[1-4]$/.test(rank) ? rank : undefined,
    authors: array(paper.authors)
      .map((author) => ({
        name: personName(author?.user?.fullName || author?.name),
        memberId: author?.user?._id ? String(author.user._id) : undefined,
      }))
      .filter((author) => author.name),
    link,
    doi: link?.match(/doi\.org\/(10\.\S+)/i)?.[1],
    fields: fieldsOf([paper.title, paper.researchArea, ...array(paper.keywords)].map(clean).join(" ")),
    updated: changed(paper),
  };
};

const byYear = (a: Paper, b: Paper) => b.year - a.year;

export const getPublishedPapers = cache(async (): Promise<Paper[]> =>
  (await readList("/paper/public/query?status=published")).map(toPaper).sort(byYear)
);

export const getOngoingPapers = cache(async (): Promise<Paper[]> =>
  (await readList("/paper/public/query?status=ongoing")).map(toPaper).sort(byYear)
);

export const getAllPapers = cache(async (): Promise<Paper[]> =>
  (await readList("/paper/public")).map(toPaper).sort(byYear)
);

/** Takes the address of a paper or, for links made before titles were used, its id. */
export const getPaper = cache(async (key: string): Promise<PaperDetail | null> => {
  let id: string | undefined = /^[0-9a-f]{24}$/i.test(key) ? key : undefined;
  const code = id ? undefined : paperCode(key);
  if (code) {
    const papers = await getAllPapers();
    // Without the list a code cannot be looked up: that is an outage, not a missing paper
    if (papers.length === 0) throw new Error("The paper list could not be loaded");
    id = (papers.find((item) => item.slug === key) ?? papers.find((item) => item.id.endsWith(code)))?.id;
  }
  if (!id) return null;
  const paper = await readOne(`/paper/public/${id}`);
  if (!paper?._id) return null;
  return {
    ...toPaper(paper),
    abstract: abstractOf(paper.abstract),
    keywords: strings(paper.keywords),
    researchArea: clean(paper.researchArea),
    volume: clean(paper.volume),
    impactFactor: (venueOf(paper) && Number(paper.impactFactor)) || undefined,
    citations: Number(paper.citations) || undefined,
    funding: clean(paper.funding),
  };
});

/* ── People ─────────────────────────────────────────────── */

const toMember = (member: any): Omit<Member, "slug"> => ({
  id: String(member._id),
  name: personName(member.fullName),
  designation: clean(member.designation) || "Member",
  title: clean(member.shortBio),
  position: clean(member.current?.inst_designation),
  department: clean(member.current?.department),
  institution: clean(member.current?.institution),
  photo: image(member.image),
  interests: [...new Set([...strings(member.expertise), ...strings(member.research)])],
  citations: Number(member.citations) || 0,
  paperCount: array(member.publications).length,
  order: typeof member.order === "number" ? member.order : undefined,
});

export const getMembers = cache(async (): Promise<Member[]> =>
  withSlugs((await readList("/users/research-members")).map(toMember).filter((member) => member.name), (member) => member.name)
);

/** Address of a member known only by id, as in the author list of a paper. */
export async function memberPath(id: string) {
  const member = (await getMembers()).find((item) => item.id === id);
  return `/team-members/${member?.slug ?? id}`;
}

const socialLabels: Record<string, string> = {
  google_scholar: "Google Scholar",
  orcid: "ORCID",
  researchgate: "ResearchGate",
  linkedin: "LinkedIn",
  portfolio: "Personal website",
};

export const getMember = cache(async (key: string): Promise<MemberDetail | null> => {
  const found = await locate(key, await getMembers(), "/users/research-members");
  if (!found) return null;
  const { id, slug } = found;
  const posts = await getPosts();
  const member = await readOne(`/users/research-members/${id}`);
  if (!member?._id) return null;
  const study = member.CurrentInstitutionAcademic ?? {};
  const degree = [study.degree, study.department, study.institution].map(clean).filter(Boolean).join(", ");
  const papers = array(member.publications)
    .filter((paper) => paper && typeof paper === "object" && paper.isApproved !== false)
    .map(toPaper)
    .sort(byYear);
  return {
    ...toMember(member),
    slug,
    paperCount: papers.length,
    about: cleanLines(member.aboutYourSelf),
    email: clean(member.email),
    degree: degree && study.status === "Ongoing" && study.degree ? `${degree} (ongoing)` : degree,
    links: Object.entries(socialLabels).flatMap(([key, label]) => {
      const href = webLink(member.socialLinks?.[key]);
      return href ? [{ label, href }] : [];
    }),
    awards: strings(member.awards),
    conferences: array(member.conferences)
      .map((item) => ({ name: clean(item?.name), role: clean(item?.role), topic: clean(item?.topic) }))
      .filter((item) => item.name || item.topic),
    papers,
    posts: array(member.blogs)
      .filter((post) => post && typeof post === "object")
      .map(toPost)
      .map((post) => ({ ...post, slug: posts.find((item) => item.id === post.id)?.slug ?? post.id })),
  };
});

/* ── Achievements and conferences ───────────────────────── */

const toNotice = (item: any): Omit<Notice, "slug"> => ({
  id: String(item._id),
  title: clean(cleanNotice(item.title)),
  description: cleanNotice(item.description),
  image: image(item.imageUrl),
});

export const getAchievements = cache(async (): Promise<Notice[]> =>
  withSlugs((await readList("/achievement/public")).map(toNotice), (item) => item.title)
);

export const getConferences = cache(async (): Promise<Notice[]> =>
  withSlugs((await readList("/international-conference/public")).map(toNotice), (item) => item.title)
);

/* ── Courses ────────────────────────────────────────────── */

/** Teachers and speakers chosen from the team show the name, photo and title of their profile. */
const toPeople = (people: any, members: Member[], aboutOf: (person: any) => string): Person[] =>
  array(people)
    .map((person) => {
      const member = person?.memberId && members.find((item) => item.id === person.memberId);
      const experience = clean(String(person?.experience ?? ""));
      return {
        name: member ? member.name : clean(person?.name),
        photo: (member && member.photo) || image(person?.imageUrl),
        about: aboutOf(person) || (member ? roleOf(member) : ""),
        experience: /\d/.test(experience) ? (/^\d+$/.test(experience) ? `${experience} years` : experience) : undefined,
        slug: member ? member.slug : undefined,
      };
    })
    .filter((person) => person.name);

const past = (value?: string) => !!value && new Date(value).getTime() < Date.now();

function enrolmentOf(course: any, settings: Programme["settings"]): { open: boolean; enrolment: string } {
  const answer = (open: boolean, enrolment = open ? "Enrolment open" : "Enrolment closed") => ({ open, enrolment });
  if (settings) {
    if (settings.isOpen) return answer(true);
    if (settings.closedReason === "not_started" && settings.opensAt) return answer(false, `Enrolment opens ${formatDate(settings.opensAt)}`);
    return answer(false);
  }
  if (course.status === "completed") return answer(false, "Completed");
  if (past(course.deadline)) return answer(false);
  if (typeof course.enrolmentOpen === "boolean") return answer(course.enrolmentOpen);
  // With neither, people can join until the first class
  return answer(course.deadline ? true : !past(course.startDate) && course.status !== "ongoing");
}

const toCourse = (course: any, programmes: Programme[]): Omit<Course, "slug"> => {
  const programme = programmeOf(course, programmes);
  const settings = programme?.settings;
  return {
    id: String(course._id),
    title: clean(course.title),
    description: cleanLines(course.description),
    image: image(course.imageUrl),
    category: clean(course.category?.name),
    ...enrolmentOf(course, settings),
    startDate: settings?.startsAt ?? course.startDate,
    deadline: settings ? settings.closesAt : (course.deadline ?? undefined),
    students: programme ? programme.registered : Number(course.enrolled) || 0,
    batch: /^batch/i.test(programme?.batch ?? "") ? programme!.batch : "",
    duration: clean(course.duration),
    level: clean(course.level),
    language: clean(course.language),
    location: clean(course.location),
    fee: settings ? formatFee(settings.fee) : course.isFree ? "Free" : course.fee == null ? "" : formatFee(course.fee),
    regularFee: settings && settings.regularFee > settings.fee ? formatFee(settings.regularFee) : "",
    lowerFeeUntil: settings && settings.regularFee > settings.fee ? settings.earlyBirdEndsAt : undefined,
    certificate: Boolean(course.certificate),
    updated: changed(course),
  };
};

/** Records of the dashboard, worked out exactly as the public page shows them. */
export const describeCourses = (records: any[], programmes: Programme[]) => records.map((course) => toCourse(course, programmes));

export const getCourses = cache(async (): Promise<Course[]> => {
  const [courses, programmes] = await Promise.all([readList("/course"), getProgrammes()]);
  return withSlugs(courses.map((course) => toCourse(course, programmes)), (course) => course.title);
});

export const getCourse = cache(async (key: string): Promise<CourseDetail | null> => {
  const found = await locate(key, await getCourses(), "/course");
  if (!found) return null;
  const [course, programmes, members] = await Promise.all([readOne(`/course/${found.id}`), getProgrammes(), getMembers()]);
  if (!course?._id) return null;
  const meaningful = (items: string[]) => items.filter((item) => !/^n\/?a$/i.test(item));
  const programme = programmeOf(course, programmes);
  return {
    ...toCourse(course, programmes),
    slug: found.slug,
    curriculum: safeHtml(course.curriculum),
    outcomes: meaningful(strings(course.whatYouWillLearn)),
    requirements: meaningful(strings(course.requirements)),
    capacity: Number(course.capacity) || 0,
    lifetimeAccess: Boolean(course.lifetimeAccess),
    enrollLink: webLink(course.enrollLink) ?? programme?.url,
    detailsLink: programme?.url,
    offlineLocation: clean(course.offlineLocation),
    tags: strings(course.tags),
    instructors: toPeople(course.instructors, members, (person) => clean(person?.specialization)),
  };
});

/* ── Events ─────────────────────────────────────────────── */

/** Length of an event that begins and ends on one day. */
const minutesOf = (event: any) => {
  const minutes = (new Date(event.endDate ?? NaN).getTime() - new Date(event.startDate ?? NaN).getTime()) / 60_000;
  return minutes > 0 && minutes < 24 * 60 ? minutes : 0;
};

const toEvent = (event: any): Omit<EventItem, "slug"> => ({
  id: String(event._id),
  title: clean(event.title),
  description: cleanLines(event.description),
  startDate: event.startDate,
  endDate: event.endDate,
  location: clean(event.location),
  image: image(event.imageUrl),
  fee: formatFee(event.registrationFee),
  updated: changed(event),
});

export const getEvents = cache(async (): Promise<EventItem[]> =>
  withSlugs((await readList("/event")).map(toEvent), (event) => event.title)
);

export const getEvent = cache(async (key: string): Promise<EventDetail | null> => {
  const found = await locate(key, await getEvents(), "/event");
  if (!found) return null;
  const [event, members] = await Promise.all([readOne(`/event/${found.id}`), getMembers()]);
  if (!event?._id) return null;
  return {
    ...toEvent(event),
    slug: found.slug,
    agenda: safeHtml(event.agenda),
    minutes: Number(event.eventDuration) || minutesOf(event),
    registered: Number(event.registered) || 0,
    capacity: Number(event.maxAttendees) || 0,
    registrationLink: webLink(event.registrationLink),
    speakers: toPeople(event.speakers, members, (person) => cleanLines(person?.bio)),
  };
});

/* ── Blog ───────────────────────────────────────────────── */

function toPost(post: any): Omit<Post, "slug"> {
  const title = clean(post.title);
  let text = textOf(post.content);
  if (title && text.startsWith(title)) text = text.slice(title.length).trim();
  return {
    id: String(post._id),
    title,
    author: personName(post.author?.fullName),
    authorId: post.author?._id ? String(post.author._id) : undefined,
    category: clean(post.category?.name),
    date: post.publishedDate || post.createdAt,
    image: image(post.imageUrl),
    excerpt: text.length <= 220 ? text : `${text.slice(0, 220).replace(/\s+\S*$/, "")}…`,
    updated: changed(post),
  };
}

const isApproved = (post: any) => !post.status || post.status === "approved";

export const getPosts = cache(async (): Promise<Post[]> =>
  withSlugs(
    (await readList("/blog", (data) => (Array.isArray(data) ? data : data?.blogs))).filter(isApproved).map(toPost),
    (post) => post.title
  ).sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime())
);

export const getPost = cache(async (key: string): Promise<PostDetail | null> => {
  const found = await locate(key, await getPosts(), "/blog");
  if (!found) return null;
  const data = await readOne(`/blog/${found.id}`);
  const post = data?.blog ?? data;
  if (!post?._id || !isApproved(post)) return null;
  const summary = toPost(post);
  // Posts often open with their own title, which the page already shows above.
  const html = safeHtml(post.content).replace(/^\s*<(p|h[1-6])>(.*?)<\/\1>/s, (first, _tag, inner) =>
    textOf(inner) === summary.title ? "" : first
  );
  return { ...summary, slug: found.slug, html };
});
