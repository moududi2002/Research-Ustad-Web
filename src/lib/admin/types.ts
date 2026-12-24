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
