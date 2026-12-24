import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, FileText, Mail, MapPin, Phone, RotateCcw, ShieldCheck } from "lucide-react";
import { Facebook, LinkedIn, WhatsApp, YouTube } from "@/components/ui/BrandIcons";
import { ButtonLink, Wrap } from "@/components/ui/primitives";
import { contact, type NavLink } from "@/lib/site";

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
      { name: "Events", href: "/event" },
      { name: "Higher Study", href: "/higher-study" },
    ],
  },
  {
    title: "Organization",
    links: [
      { name: "About", href: "/about-us" },
      { name: "Team", href: "/team-members" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
      { name: "Log in", href: "/login" },
    ],
  },
];

const legal = [
  { icon: FileText, name: "Terms & Conditions", href: "/terms-and-conditions" },
  { icon: RotateCcw, name: "Return & Refund Policy", href: "/return-and-refund-policy" },
  { icon: ShieldCheck, name: "Privacy Policy", href: "/privacy-policy" },
];

const socials = [
  { icon: Facebook, href: contact.facebook, label: "Facebook" },
  { icon: LinkedIn, href: contact.linkedin, label: "LinkedIn" },
  { icon: YouTube, href: contact.youtube, label: "YouTube" },
  { icon: WhatsApp, href: contact.whatsappHref, label: "WhatsApp" },
].filter((item) => item.href);

const title = "font-ru-display text-[1.125rem] text-white";
const line = "inline-flex items-center gap-3 py-1.5 transition-colors hover:text-white";
const mark = "size-[1.125rem] shrink-0 text-ru-gold";

export default function SiteFooter() {
  return (
    <footer className="ru-dark text-[0.9375rem] text-white/75">
      {/* Invitation, over a still of the flying papers */}
      <div className="relative overflow-hidden bg-ru-navy">
        <Image
          src="/film/flock.webp"
          alt=""
          fill
          sizes="100vw"
          className="ru-film object-cover object-right opacity-45 lg:opacity-70"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ru-navy from-15% via-ru-navy/70 via-50% to-transparent to-75%" />
        <Wrap className="relative flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <p className="ru-h2 max-w-[20ch] text-white">Every good study starts with a conversation.</p>
            <p className="mt-4 max-w-[34rem] text-[1.0625rem] text-white/85">
              Bring us a question, a draft or just an interest. We will help you find the next step.
            </p>
          </div>
          <ButtonLink href="/contact" tone="gold" className="shrink-0 self-start lg:self-center">
            Start a Conversation
            <ArrowUpRight aria-hidden className="size-4" />
          </ButtonLink>
        </Wrap>
      </div>

      <div className="border-t-[3px] border-ru-gold bg-ru-navy-deep">
        <Wrap className="grid gap-x-12 gap-y-12 pb-14 pt-14 md:grid-cols-12 lg:pt-20">
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="inline-block bg-white px-6 py-4">
              <Image src="/brand/logo.png" alt="Research Ustad: Dare to Dream Big" width={283} height={264} className="h-32 w-auto" />
            </Link>
            <p className="mt-6 max-w-[40ch]">
              Advancing research. Empowering global scholars through publications,
              mentorship, and international collaboration.
            </p>
            <address className="mt-6 not-italic text-white/90">
              <ul>
                <li>
                  <a href={`mailto:${contact.email}`} className={line}>
                    <Mail aria-hidden className={mark} />
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={contact.whatsappTel} className={line}>
                    <Phone aria-hidden className={mark} />
                    {contact.whatsapp}
                  </a>
                </li>
                <li className="inline-flex items-center gap-3 py-1.5">
                  <MapPin aria-hidden className={mark} />
                  {contact.location}
                </li>
              </ul>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:col-span-7 lg:col-span-5">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className={title}>{column.title}</h2>
                <ul className="mt-4">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="inline-block py-1.5 transition-colors hover:text-white">
                        <span className="ru-hoverline">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="md:col-span-12 lg:col-span-3">
            <h2 className={title}>Connect</h2>
            <p className="mt-4 max-w-[34ch]">Follow our research updates and join the conversation.</p>
            <ul className="mt-5 grid grid-cols-2 gap-px bg-white/15 p-px sm:grid-cols-4 lg:grid-cols-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-13 items-center gap-3 bg-ru-navy-deep px-4 font-medium text-white transition-colors hover:bg-ru-gold hover:text-ru-navy-deep"
                  >
                    <Icon className="size-[1.125rem] shrink-0" />
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/15 pt-10 md:col-span-12 md:grid md:grid-cols-12 md:gap-x-12">
            <div className="md:col-span-5 lg:col-span-4">
              <h2 className={title}>Legal & Policies</h2>
              <ul className="mt-4">
                {legal.map(({ icon: Icon, name, href }) => (
                  <li key={href}>
                    <Link href={href} className={line}>
                      <Icon aria-hidden className={mark} />
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-3.5 border border-white/20 px-4 py-3.5 lg:max-w-[19rem]">
                <BadgeCheck aria-hidden className="size-6 shrink-0 text-ru-gold" />
                <span>
                  <span className="block text-[0.8125rem]">Trade license no.</span>
                  <span className="block font-semibold tabular-nums text-white">{contact.tradeLicense}</span>
                </span>
              </p>
            </div>
            <div className="mt-10 md:col-span-7 md:mt-0 lg:col-span-8">
              <h2 className={title}>Secure payment powered by PayStation</h2>
              <div className="mt-5 bg-white p-2.5">
                <Image
                  src="/brand/payment-methods.webp"
                  alt="Payment methods accepted through PayStation"
                  width={1600}
                  height={316}
                  sizes="(max-width: 768px) 92vw, 860px"
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-3 text-[0.875rem]">Secure and convenient payment options for Research Ustad.</p>
            </div>
          </div>
        </Wrap>

        <div className="border-t border-white/15">
          <Wrap className="flex flex-col gap-x-8 gap-y-2 pb-24 pt-6 text-[0.875rem] sm:flex-row sm:justify-between sm:pb-6 sm:pr-28 2xl:pr-12">
            <p>© {new Date().getFullYear()} Research Ustad. All rights reserved.</p>
            <p>
              Developed by{" "}
              <a
                href="https://moududi.researchustad.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ru-gold hover:text-white"
              >
                Research Ustad Team
              </a>
            </p>
          </Wrap>
        </div>
      </div>
    </footer>
  );
}
