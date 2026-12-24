import type { Film } from "./film";

export const homeTitle = "Research Ustad: Research, Mentorship and Publications";
export const homeDescription =
  "An interdisciplinary research organization based in Dhaka, Bangladesh. Explore our publications, research mentorship, courses and international collaboration.";

interface PageInfo {
  /** Title in search results and in the browser tab; the site name is added after it. */
  title: string;
  /** Shown under the title in search results. About 120 to 160 characters fit there. */
  description: string;
  /** The words on the picture that Facebook, WhatsApp and LinkedIn show with a shared link. */
  heading: string;
  film: Film;
}

/** Everything search engines and social networks are told about the fixed pages, in one place. */
export const pages = {
  "/about-us": {
    title: "About Us: Mission, Vision and Leadership",
    description:
      "Who we are: an interdisciplinary research organization with a mission in mentorship, responsible research and academic development. Meet our leadership.",
    heading: "A place where curiosity becomes research.",
    film: "tree",
  },
  "/published": {
    title: "Publications: Journal and Conference Papers",
    description:
      "Journal articles, conference papers and book chapters by Research Ustad members, newest first, with authors, journal, ranking and DOI for each one.",
    heading: "Publications",
    film: "stacks",
  },
  "/allpapers": {
    title: "All Research Papers",
    description:
      "Search all research by Research Ustad members in one place: published papers and work in progress in AI, health, cybersecurity, climate and data science.",
    heading: "Research Papers",
    film: "stacks",
  },
  "/ongoing-projects": {
    title: "Ongoing Research Projects",
    description:
      "Studies that Research Ustad members are working on now, with their authors and research fields. They move to Publications once they are accepted.",
    heading: "Ongoing Projects",
    film: "flask",
  },
  "/international-conferences": {
    title: "International Conferences",
    description: "International conferences where Research Ustad members have presented their research, with the details of each conference and presentation.",
    heading: "International Conferences",
    film: "globe",
  },
  "/achievements": {
    title: "Research Awards and Achievements",
    description: "Awards, rankings, fellowships and journal acceptances earned by the people at Research Ustad.",
    heading: "Achievements",
    film: "trophy",
  },
  "/course": {
    title: "Research Courses and Workshops",
    description:
      "Live research courses and workshops from Research Ustad on research methods, academic writing and publishing. See fees, dates and open enrolment.",
    heading: "Research courses and workshops",
    film: "book",
  },
  "/services": {
    title: "Thesis, Paper and Research Mentorship",
    description:
      "One-to-one research mentorship and guidance on your thesis, research paper, academic project or lab report. The work stays yours. Send an inquiry.",
    heading: "Research & Academic Services",
    film: "compass",
  },
  "/team-members": {
    title: "Our People: Researchers and Mentors",
    description:
      "Meet the team leads, advisors, mentors, research associates and junior researchers of Research Ustad, with their publications and research interests.",
    heading: "Our People",
    film: "people",
  },
  "/event": {
    title: "Research Workshops, Seminars and Events",
    description: "Upcoming and past workshops, seminars and conferences of Research Ustad, where our members meet, teach and present their research.",
    heading: "Events",
    film: "calendar",
  },
  "/blog": {
    title: "Blog on Research and Academic Writing",
    description: "Notes on doing research, writing it up and getting it published, for students and early researchers, from the people at Research Ustad.",
    heading: "Blog",
    film: "pen",
  },
  "/contact": {
    title: "Contact",
    description: "Write to Research Ustad about research, mentorship, courses or collaboration: contact form, email, WhatsApp and phone. We are based in Dhaka.",
    heading: "Contact",
    film: "plane",
  },
  "/higher-study": {
    title: "Higher Study and Scholarship Guidance",
    description: "Guidance on studying abroad: choosing a university, finding scholarships and preparing applications, with help from Research Ustad.",
    heading: "Higher Study",
    film: "cap",
  },
  "/language": {
    title: "IELTS, PTE and Academic Writing Training",
    description: "Language training for study and work abroad: IELTS and PTE preparation, academic writing and communication skills with Research Ustad.",
    heading: "Language",
    film: "speech",
  },
  "/trending": {
    title: "AI, Data Science and Cybersecurity Training",
    description: "Training in the skills most in demand: artificial intelligence and machine learning, data science, cybersecurity and large language models.",
    heading: "Trending Skills",
    film: "bulb",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions",
    description: "Terms governing the use of the Research Ustad website, courses, research activities, mentorship and appointments.",
    heading: "Terms & Conditions",
    film: "shield",
  },
  "/return-and-refund-policy": {
    title: "Return & Refund Policy",
    description: "Refund rules for participants enrolled in paid courses offered by Research Ustad, and how to ask for a refund.",
    heading: "Return & Refund Policy",
    film: "receipt",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "How Research Ustad collects, uses, stores and protects the personal information of visitors, members and participants.",
    heading: "Privacy Policy",
    film: "shield",
  },
  "/site-map": {
    title: "Sitemap",
    description: "Every page of the Research Ustad website in one place: research papers by year, people, courses, events, articles, services and policies.",
    heading: "Sitemap",
    film: "compass",
  },
} satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof pages;
