import type { PaperType } from "../types";

export interface AdminMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  title: string;
  photo?: string;
  role: string;
  order?: number;
  institution: string;
  paperCount: number;
}

/** What the member form holds: every field of a profile an admin may set. */
export interface MemberInput {
  fullName: string;
  designation: string;
  image: string;
  contactNo: string;
  shortBio: string;
  aboutYourSelf: string;
  citations: number;
  current: { inst_designation: string; department: string; institution: string };
  CurrentInstitutionAcademic: { degree: string; department: string; institution: string; status: string };
  expertise: string[];
  awards: string[];
  conferences: { name: string; role: string; topic: string }[];
  socialLinks: Record<string, string>;
}

export interface NewMemberInput extends MemberInput {
  email: string;
  password: string;
  role: string;
  place: string;
}

export type NoticeKind = "achievements" | "conferences";

export interface AdminNotice {
  id: string;
  title: string;
  description: string;
  image: string;
  created?: string;
}

export interface NoticeInput {
  title: string;
  description: string;
  imageUrl: string;
  place?: string;
}

/** Someone who can be chosen as a teacher or speaker. */
export interface Candidate {
  key: string;
  name: string;
  photo?: string;
  about: string;
  /** Set for members of the team; their course page entry then follows the profile. */
  memberId?: string;
}

/** A teacher or speaker as the course or event form holds it. */
export interface ChosenPerson {
  name: string;
  imageUrl: string;
  about: string;
  memberId?: string;
  experience?: string;
}

/** One row of the course and event lists. */
export interface AdminItem {
  id: string;
  title: string;
  image: string;
  facts: string[];
  state: string;
  /** Joinable now, or still to come. */
  active: boolean;
}

export interface CourseInput {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  workshopKey: string;
  isFree: boolean;
  fee: string;
  startDate: string;
  deadline: string;
  /** "dates" follows the dates; the other two are set by hand. */
  enrolment: "dates" | "open" | "closed";
  completed: boolean;
  enrollLink: string;
  students: string;
  capacity: string;
  duration: string;
  language: string;
  level: string;
  location: string;
  offlineLocation: string;
  certificate: boolean;
  lifetimeAccess: boolean;
  outcomes: string[];
  requirements: string[];
  teachers: ChosenPerson[];
  place?: string;
}

export interface EventInput {
  title: string;
  description: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  location: string;
  registrationLink: string;
  fee: string;
  capacity: string;
  agenda: string;
  speakers: ChosenPerson[];
  place?: string;
}

export interface Category {
  id: string;
  name: string;
  /** How many courses or posts are in it. */
  count: number;
}

export type Approval = "approved" | "pending" | "rejected";

export interface AdminPaper {
  id: string;
  title: string;
  year: number;
  venue: string;
  type: PaperType;
  ongoing: boolean;
  state: Approval;
  /** Who added it. */
  by: string;
  authors: string[];
}

export interface PaperInput {
  title: string;
  year: string;
  type: PaperType;
  ongoing: boolean;
  venue: string;
  link: string;
  rank: string;
  abstract: string;
  keywords: string[];
  researchArea: string;
  volume: string;
  impactFactor: string;
  citations: string;
  funding: string;
  authors: AuthorInput[];
}

export interface AuthorInput {
  /** Only tells the rows of the form apart. */
  id: string;
  name: string;
  memberId?: string;
  role: string;
}

export interface AdminPost {
  id: string;
  title: string;
  image: string;
  category: string;
  date?: string;
  by: string;
  state: Approval;
}

export interface PostInput {
  title: string;
  category: string;
  imageUrl: string;
  date: string;
  content: string;
}

export interface Waiting {
  id: string;
  kind: "paper" | "blog";
  title: string;
  by: string;
  about: string;
  text: string;
  link?: string;
}

/** Answer of every dashboard action: what to tell the person who pressed the button. */
export type Result<T = undefined> = { ok: true; message: string; data?: T } | { ok: false; message: string };

export type OrderedList = "members" | "courses" | "events" | "achievements" | "conferences";
