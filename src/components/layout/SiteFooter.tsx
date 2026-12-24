import Image from "next/image";
import Link from "next/link";
import { Facebook, LinkedIn, WhatsApp, YouTube } from "@/components/ui/BrandIcons";
import { Wrap } from "@/components/ui/primitives";
import { contact, legalLinks, type NavLink } from "@/lib/site";

const columns: { title: string; links: NavLink[] }[] = [
  {
    title: "Research",
    links: [
      { name: "Publications", href: "/published" },
      { name: "Ongoing Projects", href: "/ongoing-projects" },
      { name: "International Conferences", href: "/international-conferences" },
      { name: "Achievements", href: "/achievements" },
    ],
  },
  {
    title: "Academy",
    links: [
      { name: "Courses", href: "/course" },
      { name: "Services", href: "/services" },
      { name: "Higher Study", href: "/higher-study" },
      { name: "Events", href: "/event" },
    ],
  },
  {
    title: "Organization",
    links: [
      { name: "About", href: "/about-us" },
      { name: "Team", href: "/team-members" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

const socials = [
  { icon: Facebook, href: contact.facebook, label: "Facebook" },
  { icon: LinkedIn, href: contact.linkedin, label: "LinkedIn" },
  { icon: YouTube, href: contact.youtube, label: "YouTube" },
  { icon: WhatsApp, href: contact.whatsappHref, label: "WhatsApp" },
].filter((item) => item.href);

export default function SiteFooter() {
  return (
    <footer className="ru-dark bg-ru-navy-deep text-[0.9375rem] text-white/75">
      <Wrap className="grid gap-x-12 gap-y-14 py-16 md:grid-cols-6 lg:grid-cols-12 lg:py-20">
        <div className="md:col-span-6 lg:col-span-5">
          <Link href="/" className="inline-flex items-center gap-4">
            <Image src="/brand/emblem-light.png" alt="" width={112} height={112} className="size-14" />
            <span className="font-ru-display text-[1.75rem] leading-none tracking-[-0.03em] text-white">
              Research Ustad
            </span>
          </Link>
          <p className="mt-6 max-w-[42ch]">
            Advancing research. Empowering global scholars through publications,
            mentorship, and international collaboration.
          </p>
          <address className="mt-7 space-y-1.5 not-italic">
            <p>{contact.location}</p>
            <p>
              <a href={`mailto:${contact.email}`} className="text-white hover:text-ru-rose">
                {contact.email}
              </a>
            </p>
            <p>
              <a href={contact.whatsappTel} className="text-white hover:text-ru-rose">
                {contact.whatsapp}
              </a>
            </p>
          </address>
          <ul className="mt-7 flex gap-2.5">
            {socials.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-ru-rose hover:bg-ru-rose hover:text-ru-navy-deep"
                >
                  <Icon className="size-[1.125rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-6 lg:col-span-7">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-ru-display text-[1.125rem] text-white">{column.title}</h2>
              <ul className="mt-4">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="inline-block py-1.5 transition-colors hover:text-white">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/15 pt-10 md:col-span-6 lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-white">Secure payment through PayStation</p>
            <p className="mt-1 text-[0.875rem]">Trade license no. {contact.tradeLicense}</p>
          </div>
          <div className="mt-6 bg-white p-2.5 lg:col-span-7 lg:mt-0">
            <Image
              src="/brand/payment-methods.webp"
              alt="Payment methods accepted through PayStation"
              width={1600}
              height={316}
              sizes="(max-width: 1024px) 92vw, 760px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Wrap>

      <div className="border-t border-white/15">
        <Wrap className="flex flex-col gap-x-8 gap-y-3 pb-24 pt-6 text-[0.875rem] sm:pb-6 lg:flex-row lg:items-center lg:justify-between lg:pr-52">
          <p>© {new Date().getFullYear()} Research Ustad. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-1 hover:text-white">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Developed by{" "}
            <a
              href="https://moududi.researchustad.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-ru-rose"
            >
              Research Ustad Team
            </a>
          </p>
        </Wrap>
      </div>
    </footer>
  );
}
