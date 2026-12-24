export type NavLink = { name: string; href: string; note?: string };
export type NavEntry = NavLink & { children?: NavLink[] };

export const mainNav: NavEntry[] = [
  { name: "About", href: "/about-us" },
  {
    name: "Research",
    href: "/allpapers",
    children: [
      { name: "Research fields", href: "/#focus", note: "What we study, with recent papers in each field" },
      { name: "Ongoing projects", href: "/ongoing-projects", note: "Work in progress across the group" },
      { name: "All papers", href: "/allpapers", note: "Search published and ongoing work together" },
      { name: "International conferences", href: "/international-conferences", note: "Papers our members have presented" },
      { name: "Achievements", href: "/achievements", note: "Awards, rankings and acceptances" },
    ],
  },
  { name: "Publications", href: "/published" },
  {
    name: "Academy",
    href: "/course",
    children: [
      { name: "Courses and workshops", href: "/course", note: "Open and running programmes" },
      { name: "Trending skills", href: "/trending", note: "AI, data science, cybersecurity" },
      { name: "Higher study", href: "/higher-study", note: "Admission and scholarship guidance" },
      { name: "Language", href: "/language", note: "IELTS, PTE and academic writing" },
    ],
  },
  { name: "Services", href: "/services" },
  { name: "People", href: "/team-members" },
  {
    name: "News & Events",
    href: "/event",
    children: [
      { name: "Events", href: "/event", note: "Workshops, seminars and conferences" },
      { name: "Blog", href: "/blog", note: "Articles from our researchers" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export const contact = {
  email: "info@researchustad.org",
  phone: "+1 (912) 794-1871",
  phoneHref: "tel:+19127941871",
  whatsapp: "+880 1724-653054",
  whatsappHref: "https://wa.me/8801724653054",
  whatsappTel: "tel:+8801724653054",
  location: "Dhaka, Bangladesh",
  /* Paste the full address of each page here, for example
     "https://www.facebook.com/your-page". An empty one is not shown. */
  facebook: "",
  linkedin: "",
  youtube: "",
  tradeLicense: "2026-3814-747-000649",
};

export const legalLinks: NavLink[] = [
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
  { name: "Return & Refund Policy", href: "/return-and-refund-policy" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];
