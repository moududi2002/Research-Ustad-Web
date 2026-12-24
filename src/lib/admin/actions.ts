"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clean } from "../format";
import { WORKSHOP_URL } from "../config";
import { getProgrammes } from "../workshop";
import { ApiError, api, session } from "./api";
import { agendaHtml } from "./agenda";
import { fromField } from "./dates";
import type {
  Candidate,
  ChosenPerson,
  CourseInput,
  EventInput,
  MemberInput,
  NewMemberInput,
  NoticeInput,
  NoticeKind,
  OrderedList,
  Result,
} from "./types";

/*
 * Everything the dashboard changes goes through here. The backend checks the
 * session and the role on each request; nothing is decided from what the page sent.
 */

const isId = (id: unknown): id is string => typeof id === "string" && /^[0-9a-f]{24}$/i.test(id);

/** Runs a change, shows it on the public site at once, and turns every failure into a message. */
async function change<T = undefined>(message: string, work: () => Promise<T>): Promise<Result<T>> {
  try {
    const data = await work();
    revalidatePath("/", "layout");
    return { ok: true, message, data };
  } catch (error) {
    if (error instanceof ApiError) return { ok: false, message: error.message };
    throw error;
  }
}

/** Stores a photo and answers with its address. */
export async function uploadPhoto(form: FormData): Promise<Result<string>> {
  try {
    const file = form.get("file");
    if (!(file instanceof File)) return { ok: false, message: "Choose a photo first." };
    const body = new FormData();
    body.append("file", file, file.name);
    return { ok: true, message: "Photo added.", data: String((await api("/media", "POST", body)).url) };
  } catch (error) {
    if (error instanceof ApiError) return { ok: false, message: error.message };
    throw error;
  }
}

const text = (value: unknown, length = 300) => String(value ?? "").trim().slice(0, length);
const list = (value: unknown) => (Array.isArray(value) ? value : []).map((item) => text(item)).filter(Boolean).slice(0, 60);
const link = (value: unknown) => {
  const address = text(value, 600);
  return address && !/^https?:\/\//i.test(address) ? `https://${address}` : address;
};

const memberFields = (input: MemberInput) => ({
  fullName: text(input.fullName),
  designation: text(input.designation),
  shortBio: text(input.shortBio),
  aboutYourSelf: text(input.aboutYourSelf, 6000),
  citations: Math.max(0, Math.round(Number(input.citations)) || 0),
  current: {
    inst_designation: text(input.current?.inst_designation),
    department: text(input.current?.department),
    institution: text(input.current?.institution),
  },
  CurrentInstitutionAcademic: {
    degree: text(input.CurrentInstitutionAcademic?.degree),
    department: text(input.CurrentInstitutionAcademic?.department),
    institution: text(input.CurrentInstitutionAcademic?.institution),
    status: input.CurrentInstitutionAcademic?.status === "Completed" ? "Completed" : "Ongoing",
  },
  expertise: list(input.expertise),
  research: [],
  awards: list(input.awards),
  conferences: (Array.isArray(input.conferences) ? input.conferences : [])
    .map((item) => ({ name: text(item?.name), role: text(item?.role), topic: text(item?.topic) }))
    .filter((item) => item.name || item.role || item.topic),
  socialLinks: Object.fromEntries(
    ["google_scholar", "orcid", "researchgate", "linkedin", "portfolio"].map((key) => [key, link(input.socialLinks?.[key])])
  ),
});

export async function createMember(input: NewMemberInput) {
  const name = clean(input.fullName);
  const phone = text(input.contactNo, 40);
  return change(`${name} was added.`, async () => {
    const member = (
      await api("/users/create-json", "POST", {
        ...memberFields(input),
        ...(phone && { contactNo: phone }),
        ...(input.image && { image: text(input.image, 600) }),
        email: text(input.email).toLowerCase(),
        password: String(input.password ?? ""),
        role: input.role === "admin" ? "admin" : "user",
        place: input.place === "first" ? "first" : "last",
      })
    ) as any;
    return String((Array.isArray(member) ? member[0] : member)?._id ?? "");
  });
}

export async function updateMember(id: string, input: MemberInput) {
  if (!isId(id)) return { ok: false as const, message: "This member does not exist." };
  return change("Changes saved.", async () => {
    await api(`/users/research-members/${id}`, "PATCH", {
      ...memberFields(input),
      contactNo: text(input.contactNo, 40),
      ...(input.image && { image: text(input.image, 600) }),
    });
  });
}

export async function changeMemberRole(id: string, name: string, role: string) {
  if (!isId(id)) return { ok: false as const, message: "This member does not exist." };
  return change(role === "admin" ? `${name} is now a member.` : `${name} is now an admin.`, async () => {
    await api(`/users/toggle-role/${id}`, "PUT");
  });
}

/** How many papers would be deleted together with a member. */
export async function countOwnedPapers(id: string): Promise<number | null> {
  if (!isId(id)) return null;
  try {
    const papers = await api(`/paper/personalPapers/${id}`);
    return Array.isArray(papers) ? papers.length : null;
  } catch {
    return null;
  }
}

export async function deleteMember(id: string, name: string) {
  if (!isId(id)) return { ok: false as const, message: "This member does not exist." };
  const result = await change(`${name} was deleted.`, async () => {
    await api(`/users/research-members/${id}`, "DELETE");
  });
  // The page this came from is gone with the member
  if (result.ok) redirect("/admin/dashboard/members");
  return result;
}

export async function saveOrder(kind: OrderedList, ids: string[]) {
  if (!Array.isArray(ids) || !ids.every(isId)) return { ok: false as const, message: "This order could not be read. Reload the page and try again." };
  return change("Order saved.", async () => {
    await api(`/order/${kind}`, "PATCH", { ids });
  });
}

const noticePath: Record<NoticeKind, string> = { achievements: "/achievement", conferences: "/international-conference" };

export async function saveNotice(kind: NoticeKind, id: string | null, input: NoticeInput) {
  const path = noticePath[kind];
  if (!path || (id !== null && !isId(id))) return { ok: false as const, message: "This entry does not exist." };
  const fields = { title: text(input.title, 400), description: text(input.description, 12_000), imageUrl: text(input.imageUrl, 600) };
  return change(id ? "Changes saved." : `“${clean(fields.title)}” was added.`, async () => {
    if (id) await api(`${path}/${id}`, "PUT", fields);
    else await api(path, "POST", { ...fields, place: input.place === "last" ? "last" : "first" });
  });
}

export async function deleteNotice(kind: NoticeKind, id: string, title: string) {
  const path = noticePath[kind];
  if (!path || !isId(id)) return { ok: false as const, message: "This entry does not exist." };
  return change(`“${title}” was deleted.`, async () => {
    await api(`${path}/${id}`, "DELETE");
  });
}

export async function approve(kind: "paper" | "blog", id: string) {
  if (!isId(id)) return { ok: false as const, message: "This entry does not exist." };
  return change(kind === "paper" ? "Paper approved. It is on the website now." : "Post approved. It is on the website now.", async () => {
    if (kind === "paper") await api(`/paper/approve/${id}`, "PUT");
    else await api(`/blog/${id}/status`, "PATCH", { status: "approved" });
  });
}

/* ── Teachers and speakers ──────────────────────────────── */

/** Teachers of the workshop site's LMS. That site asks this site's backend whether the person asking is an admin. */
export async function loadLmsTeachers(): Promise<Result<(Candidate & { email: string; teamMemberId?: string })[]>> {
  const { token } = await session();
  try {
    const response = await fetch(`${WORKSHOP_URL}/api/class/site/teachers`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    });
    if (response.status === 404) {
      return { ok: false, message: "The workshop site cannot share its teachers yet. Apply the LMS update there first." };
    }
    if (!response.ok) return { ok: false, message: "The workshop site did not share its teachers." };
    const { teachers } = await response.json();
    return {
      ok: true,
      message: "",
      data: (Array.isArray(teachers) ? teachers : []).map((item: any) => ({
        key: `lms-${item.id}`,
        name: clean(item.name),
        photo: typeof item.photo === "string" ? item.photo : undefined,
        about: "",
        email: String(item.email ?? "").toLowerCase(),
        teamMemberId: item.teamMemberId ? String(item.teamMemberId) : undefined,
      })),
    };
  } catch {
    return { ok: false, message: "The workshop site could not be reached." };
  }
}

const people = (list: unknown) =>
  (Array.isArray(list) ? (list as ChosenPerson[]) : [])
    .map((person) => ({
      name: text(person?.name),
      imageUrl: text(person?.imageUrl, 600),
      about: text(person?.about, 2000),
      ...(isId(person?.memberId) && { memberId: person.memberId }),
      ...(person?.experience && { experience: text(person.experience, 60) }),
    }))
    .filter((person) => person.name)
    .slice(0, 30);

const count = (value: unknown) => {
  const number = Math.round(Number(value));
  return Number.isFinite(number) && number > 0 ? number : null;
};

/* ── Courses and events ─────────────────────────────────── */

async function courseFields(input: CourseInput) {
  const programme = input.workshopKey ? (await getProgrammes(true)).find((item) => item.key === input.workshopKey) : undefined;
  const site = programme?.settings;
  const fee = site ? site.fee : input.isFree ? 0 : count(input.fee);
  return {
    title: text(input.title),
    category: isId(input.category) ? input.category : null,
    description: text(input.description, 12_000),
    imageUrl: text(input.imageUrl, 600),
    workshopKey: text(input.workshopKey, 60),
    // The page reads these from the workshop site; the copy is shown only while that site does not answer
    isFree: fee === 0,
    fee,
    startDate: site ? (site.startsAt ?? null) : fromField(input.startDate),
    deadline: site ? (site.closesAt ?? null) : fromField(input.deadline, true),
    enrolled: programme ? programme.registered : (count(input.students) ?? 0),
    enrollLink: link(input.enrollLink) || programme?.url || "",
    enrolmentOpen: site || input.enrolment === "dates" ? null : input.enrolment === "open",
    ...(input.completed ? { status: "completed" } : !input.startDate && { status: "upcoming" }),
    capacity: count(input.capacity),
    duration: text(input.duration, 80),
    language: text(input.language, 80),
    level: ["Beginner", "Intermediate", "Advanced"].includes(input.level) ? input.level : "",
    location: input.location === "Offline" ? "Offline" : "Online",
    offlineLocation: input.location === "Offline" ? text(input.offlineLocation) : "",
    certificate: input.certificate === true,
    lifetimeAccess: input.lifetimeAccess === true,
    whatYouWillLearn: list(input.outcomes),
    requirements: list(input.requirements),
    instructors: people(input.teachers).map(({ about, ...person }) => ({ ...person, specialization: about })),
  };
}

export async function saveCourse(id: string | null, input: CourseInput) {
  if (id !== null && !isId(id)) return { ok: false as const, message: "This course does not exist." };
  return change(id ? "Changes saved." : `“${clean(input.title)}” was added.`, async () => {
    const fields = await courseFields(input);
    if (id) {
      await api(`/course/${id}`, "PATCH", fields);
      return id;
    }
    return String((await api("/course", "POST", { ...fields, place: input.place === "last" ? "last" : "first" }))?._id ?? "");
  });
}

/** Takes away the long text written in the old dashboard. */
export async function removeCurriculum(id: string) {
  if (!isId(id)) return { ok: false as const, message: "This course does not exist." };
  return change("Curriculum removed.", async () => {
    await api(`/course/${id}`, "PATCH", { curriculum: "" });
  });
}

export async function saveEvent(id: string | null, input: EventInput) {
  if (id !== null && !isId(id)) return { ok: false as const, message: "This event does not exist." };
  const startDate = fromField(input.startDate);
  const endDate = fromField(input.endDate, true);
  if (startDate && endDate && endDate < startDate) return { ok: false as const, message: "The event ends before it starts. Check the two dates." };
  return change(id ? "Changes saved." : `“${clean(input.title)}” was added.`, async () => {
    const fields = {
      title: text(input.title),
      description: text(input.description, 12_000),
      imageUrl: text(input.imageUrl, 600),
      startDate,
      endDate,
      location: text(input.location),
      registrationLink: link(input.registrationLink),
      registrationFee: count(input.fee) ?? 0,
      maxAttendees: count(input.capacity),
      eventDuration: null,
      agenda: agendaHtml(text(input.agenda, 12_000)),
      speakers: people(input.speakers).map(({ about, name, imageUrl, memberId }) => ({ name, imageUrl, bio: about, ...(memberId && { memberId }) })),
    };
    if (id) {
      await api(`/event/${id}`, "PATCH", fields);
      return id;
    }
    return String((await api("/event", "POST", { ...fields, place: input.place === "last" ? "last" : "first" }))?._id ?? "");
  });
}

export async function deleteItem(kind: "courses" | "events", id: string, title: string) {
  if (!isId(id) || !["courses", "events"].includes(kind)) return { ok: false as const, message: "This entry does not exist." };
  const result = await change(`“${title}” was deleted.`, async () => {
    await api(`/${kind === "courses" ? "course" : "event"}/${id}`, "DELETE");
  });
  // The page this came from is gone with the entry
  if (result.ok) redirect(`/admin/dashboard/${kind}`);
  return result;
}

export async function saveCategory(id: string | null, name: string) {
  if (id !== null && !isId(id)) return { ok: false as const, message: "This category does not exist." };
  return change(id ? "Name changed." : `“${text(name, 50)}” was added.`, async () => {
    await api(id ? `/category/${id}` : "/category", id ? "PATCH" : "POST", { name: text(name, 50) });
  });
}

export async function deleteCategory(id: string, name: string) {
  if (!isId(id)) return { ok: false as const, message: "This category does not exist." };
  return change(`“${name}” was deleted.`, async () => {
    await api(`/category/${id}`, "DELETE");
  });
}
