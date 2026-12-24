export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://api.researchustad.org/api/v1"
).replace(/\/+$/, "");

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://researchustad.org"
).replace(/\/+$/, "");

/** The site where people register for courses and workshops; it keeps their fees, dates and students. */
export const WORKSHOP_URL = (
  process.env.NEXT_PUBLIC_WORKSHOP_URL || "https://workshop.researchustad.org"
).replace(/\/+$/, "");
