import { getAllPapers, getCourses, getEvents, getMembers, getPosts } from "@/lib/data";
import { pages } from "@/lib/pages";
import { absolute } from "@/lib/seo";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [papers, members, courses, events, posts] = await Promise.all([getAllPapers(), getMembers(), getCourses(), getEvents(), getPosts()]);
  // While the API does not answer, search engines keep getting the last complete list
  if (papers.length === 0 && members.length === 0 && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("The lists for the sitemap are unavailable; keeping the previous version.");
  }
  const entries = (path: string, items: { slug: string; updated?: string; image?: string }[]) =>
    items.map((item) => ({ url: absolute(`${path}/${item.slug}`), lastModified: item.updated, images: item.image ? [escaped(item.image)] : undefined }));

  return [
    { url: absolute("/") },
    ...Object.keys(pages).map((path) => ({ url: absolute(path) })),
    ...entries("/paper", papers),
    ...entries("/team-members", members.map(({ slug, photo }) => ({ slug, image: photo }))),
    ...entries("/course", courses),
    ...entries("/event", events),
    ...entries("/blog", posts),
  ];
}

/** Addresses of pictures are written into the file as they are. */
const escaped = (address: string) => address.replace(/&/g, "&amp;");
