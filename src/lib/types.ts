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

export interface Course {
  id: string;
  /** The title as it stands in the address of the page. */
  slug: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  /** The status set in the dashboard; it decides whether enrolment is open. */
  status: string;
  startDate?: string;
  duration: string;
  level: string;
  language: string;
  location: string;
  fee: string;
  certificate: boolean;
}

export interface CourseDetail extends Course {
  curriculum: string;
  outcomes: string[];
  requirements: string[];
  enrolled: number;
  capacity: number;
  lifetimeAccess: boolean;
  enrollLink?: string;
  offlineLocation: string;
  tags: string[];
  instructors: { name: string; photo?: string; specialization: string; experience: string }[];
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
}

export interface EventDetail extends EventItem {
  agenda: string;
  minutes: number;
  registered: number;
  capacity: number;
  registrationLink?: string;
  speakers: { name: string; bio: string; photo?: string }[];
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
}

export interface PostDetail extends Post {
  html: string;
}
