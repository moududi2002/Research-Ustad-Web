export type PaperType = "journal" | "conference" | "book chapter";

export interface PaperAuthor {
  name: string;
  /** Set when the author has a profile on this site. */
  memberId?: string;
}

export interface Paper {
  id: string;
  /** Main words of the title and a code: the address of the paper's page. */
  slug: string;
  title: string;
  year: number;
  venue: string;
  type: PaperType;
  status: string;
  rank?: string;
  authors: PaperAuthor[];
  link?: string;
  doi?: string;
  /** Keys of the research fields this paper belongs to. */
  fields: string[];
  /** Last change in the dashboard. */
  updated?: string;
}

export interface PaperDetail extends Paper {
  abstract: string;
  keywords: string[];
  researchArea: string;
  volume: string;
  impactFactor?: number;
  citations?: number;
  funding: string;
}

export interface Member {
  id: string;
  /** The name as it stands in the address of the profile. */
  slug: string;
  name: string;
  designation: string;
  title: string;
  position: string;
  department: string;
  institution: string;
  photo?: string;
  interests: string[];
  citations: number;
  paperCount: number;
  /** Place on the team page, once it has been arranged in the dashboard. */
  order?: number;
}

export interface MemberDetail extends Member {
  about: string;
  email: string;
  degree: string;
  links: { label: string; href: string }[];
  awards: string[];
  conferences: { name: string; role: string; topic: string }[];
  papers: Paper[];
  posts: Post[];
}

export interface Notice {
  id: string;
  /** The title as it stands after the # of a link that opens this notice. */
  slug: string;
  title: string;
  description: string;
  image?: string;
}

/** A course or workshop as the workshop site runs it. */
export interface Programme {
  key: string;
  title: string;
  batch: string;
  kind: "course" | "workshop";
  /** Its page on the workshop site. */
  url: string;
  registered: number;
  /** Missing when that site keeps no fee or dates for it. */
  settings?: {
    fee: number;
    regularFee: number;
    earlyBirdEndsAt?: string;
    opensAt?: string;
    closesAt?: string;
    startsAt?: string;
    isOpen: boolean;
    closedReason: string;
  };
}

export interface Course {
  id: string;
  /** The title as it stands in the address of the page. */
  slug: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  open: boolean;
  /** Enrolment in words: "Enrolment open", "Enrolment opens 2 January 2027". */
  enrolment: string;
  startDate?: string;
  /** Last day to enrol. */
  deadline?: string;
  students: number;
  batch: string;
  duration: string;
  level: string;
  language: string;
  location: string;
  fee: string;
  /** The usual fee, while a lower one is asked. */
  regularFee: string;
  lowerFeeUntil?: string;
  certificate: boolean;
  updated?: string;
}

export interface CourseDetail extends Course {
  curriculum: string;
  outcomes: string[];
  requirements: string[];
  capacity: number;
  lifetimeAccess: boolean;
  enrollLink?: string;
  /** Page with the full details on the workshop site. */
  detailsLink?: string;
  offlineLocation: string;
  tags: string[];
  instructors: Person[];
}

/** A teacher or speaker. `slug` is set for members of the team, whose name leads to their profile. */
export interface Person {
  name: string;
  photo?: string;
  about: string;
  experience?: string;
  slug?: string;
}

export type EventStatus = "upcoming" | "ongoing" | "finished";

export interface EventItem {
  id: string;
  /** The title as it stands in the address of the page. */
  slug: string;
  title: string;
  description: string;
  startDate?: string;
  endDate?: string;
  location: string;
  image?: string;
  fee: string;
  updated?: string;
}

export interface EventDetail extends EventItem {
  agenda: string;
  minutes: number;
  registered: number;
  capacity: number;
  registrationLink?: string;
  speakers: Person[];
}

export interface Post {
  id: string;
  /** The title as it stands in the address of the page. */
  slug: string;
  title: string;
  author: string;
  authorId?: string;
  category: string;
  date?: string;
  image?: string;
  excerpt: string;
  updated?: string;
}

export interface PostDetail extends Post {
  html: string;
}
