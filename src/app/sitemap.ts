import { SITE_URL } from "@/lib/config";
import { getAllPapers, getCourses, getEvents, getMembers, getPosts } from "@/lib/data";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

const pages = [
  "", "/about-us", "/published", "/allpapers", "/ongoing-projects", "/international-conferences", "/achievements",
  "/course", "/services", "/team-members", "/event", "/blog", "/contact", "/higher-study", "/language", "/trending",
  "/terms-and-conditions", "/return-and-refund-policy", "/privacy-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [papers, members, courses, events, posts] = await Promise.all([
    getAllPapers(),
    getMembers(),
    getCourses(),
    getEvents(),
    getPosts(),
  ]);
  return [
    ...pages,
    ...papers.map((item) => `/paper/${item.slug}`),
    ...members.map((item) => `/team-members/${item.slug}`),
    ...courses.map((item) => `/course/${item.slug}`),
    ...events.map((item) => `/event/${item.slug}`),
    ...posts.map((item) => `/blog/${item.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
