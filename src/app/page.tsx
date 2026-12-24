import Academy from "@/components/home/Academy";
import Community from "@/components/home/Community";
import Hero from "@/components/home/Hero";
import Introduction from "@/components/home/Introduction";
import Join from "@/components/home/Join";
import People from "@/components/home/People";
import Publications from "@/components/home/Publications";
import Research from "@/components/home/Research";
import ServicesNotice from "@/components/home/ServicesNotice";
import {
  getAchievements,
  getConferences,
  getCourses,
  getEvents,
  getMembers,
  getOngoingPapers,
  getPosts,
  getPublishedPapers,
} from "@/lib/data";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL } from "@/lib/config";
import type { Metadata } from "next";
import { eventStatus } from "@/lib/format";
import { contact } from "@/lib/site";

// Every number and list on this page comes from the dashboard and is read again each minute.
export const revalidate = 60;
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [papers, ongoing, members, courses, achievements, conferences, events, posts] = await Promise.all([
    getPublishedPapers(),
    getOngoingPapers(),
    getMembers(),
    getCourses(),
    getAchievements(),
    getConferences(),
    getEvents(),
    getPosts(),
  ]);

  // If the API stops answering while the site is live, failing here makes Next.js
  // keep serving the last good copy instead of replacing it with an empty page.
  if (
    papers.length === 0 &&
    members.length === 0 &&
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build"
  ) {
    throw new Error("Homepage data is unavailable; keeping the previous version.");
  }

  const openEvents = events
    .filter((event) => eventStatus(event) !== "finished")
    .sort((a, b) => new Date(a.startDate || 0).getTime() - new Date(b.startDate || 0).getTime());

  return (
    <>
      <JsonLd
        data={{
          "@type": "ResearchOrganization",
          name: "Research Ustad",
          url: SITE_URL,
          logo: `${SITE_URL}/brand/logo.png`,
          slogan: "Empowering Minds. Advancing Research. Shaping Tomorrow.",
          email: contact.email,
          telephone: contact.whatsapp,
          address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
          sameAs: [contact.facebook, contact.linkedin, contact.youtube],
        }}
      />
      <Hero />
      <Introduction
        totals={{
          published: papers.length,
          conferencePapers: papers.filter((paper) => paper.type === "conference").length,
          ongoing: ongoing.length,
          people: members.length,
        }}
      />
      <Research papers={papers} />
      <Publications papers={papers} ongoing={ongoing} />
      <People members={members} />
      <Academy courses={courses} />
      <Community achievements={achievements} conferences={conferences} events={openEvents} posts={posts} />
      <Join />
      <ServicesNotice />
    </>
  );
}
