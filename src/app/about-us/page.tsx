import Portrait from "@/components/ui/Portrait";
import { ButtonLink, MoreLink, PageHeader, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { getMembers } from "@/lib/data";
import { groupByRole, officersOf } from "@/lib/people";
import type { Member } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Research Ustad's mission, vision, leadership and commitment to responsible research, mentorship and academic development.",
  alternates: { canonical: "/about-us" },
};

const missionPoints = [
  "Promote research culture, scientific curiosity and critical thinking.",
  "Provide structured mentorship and practical research training.",
  "Support research methodology, data analysis and academic writing.",
  "Encourage interdisciplinary collaboration and knowledge exchange.",
  "Develop independent, ethical and responsible researchers.",
  "Bridge academic learning with real-world research experience.",
];

const journey = [
  { name: "Discover", text: "Research orientation, idea exploration and identifying meaningful research questions." },
  { name: "Design", text: "Topic selection, proposal development, literature reviews and methodology." },
  { name: "Investigate", text: "Data collection, preparation, statistical analysis and evidence-based investigation." },
  { name: "Communicate", text: "Academic writing, manuscript preparation and effective presentation of findings." },
  { name: "Advance", text: "Publication guidance, research profile development and preparation for higher education." },
  { name: "Collaborate", text: "Workshops, research communities, knowledge exchange and interdisciplinary teamwork." },
];

const commitments = [
  {
    name: "Academic integrity",
    text: "We encourage original work, responsible authorship, proper citation and respect for academic standards.",
  },
  {
    name: "Accessible learning",
    text: "We work to make meaningful research education and mentorship accessible across backgrounds and locations.",
  },
  {
    name: "Practical excellence",
    text: "Our focus is on research capabilities that learners can apply independently and responsibly.",
  },
  {
    name: "Collaborative growth",
    text: "We promote thoughtful knowledge exchange, interdisciplinary cooperation and continuous improvement.",
  },
];

const founderMessage = [
  "Research is more than writing papers or publishing findings. It is about asking meaningful questions, exploring new possibilities, and contributing knowledge that can make a difference.",
  "When we envisioned Research Ustad, our goal was to create an accessible and supportive research ecosystem where aspiring researchers could develop their skills, receive proper guidance, and connect with opportunities beyond geographical boundaries.",
  "We believe that talent exists everywhere, but access to quality research guidance and opportunities is not always equal. Through Research Ustad, we aim to help bridge that gap by encouraging collaboration, academic excellence, innovation and responsible research practices.",
  "Our journey is driven by a simple belief: every motivated learner deserves an opportunity to become a capable researcher and contribute to the global academic community.",
];

const cooMessage = [
  "At Research Ustad, our priority is to make the research journey more structured, accessible and meaningful for students and early-career researchers.",
  "We understand that starting research can be challenging. Finding the right direction, understanding research methodology, reviewing literature, working with data and preparing a manuscript often require continuous guidance and support.",
  "Our operational approach focuses on building a collaborative learning environment where researchers can develop practical skills, receive constructive mentorship and understand the standards of responsible academic work.",
  "I believe that meaningful progress comes from consistency, transparency, teamwork and a genuine commitment to learning. We will continue working to make Research Ustad a dependable platform for the next generation of researchers.",
];

function Message({
  heading,
  name,
  role,
  member,
  paragraphs,
  flipped = false,
}: {
  heading: string;
  name: string;
  role: string;
  member?: Member;
  paragraphs: string[];
  flipped?: boolean;
}) {
  const [opening, ...rest] = paragraphs;
  return (
    <article className="grid gap-x-14 gap-y-8 lg:grid-cols-10">
      <div className={flipped ? "lg:order-2 lg:col-span-4" : "lg:col-span-4"}>
        <div className="lg:sticky lg:top-28">
          <Portrait src={member?.photo} name={name} sizes="(max-width: 1024px) 92vw, 430px" />
          <p className="mt-5 font-semibold text-ru-navy">{name}</p>
          <p className="text-ru-muted">{role}</p>
          {member && (
            <p className="mt-2 text-[0.9375rem] font-semibold text-ru-rose-ink">
              <Link href={`/team-members/${member.id}`} className="ru-link">
                View profile
              </Link>
            </p>
          )}
        </div>
      </div>
      <div className="lg:col-span-6">
        <h3 className="font-semibold text-ru-rose-ink">{heading}</h3>
        <p className="mt-4 font-ru-display text-[clamp(1.3rem,1.15rem+0.8vw,1.75rem)] leading-[1.5] tracking-[-0.015em] text-ru-navy">
          {opening}
        </p>
        <div className="mt-7 space-y-5">
          {rest.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default async function AboutPage() {
  const members = await getMembers();
  const officers = officersOf(members);
  const founder = officers.find((member) => /founder|ceo/i.test(member.title));
  const coo = officers.find((member) => member !== founder && /coo|operating/i.test(member.title));

  return (
    <>
      <PageHeader
        crumbs={[{ name: "About" }]}
        title="A place where curiosity becomes research."
        lead="We are an interdisciplinary research organization that helps students, aspiring researchers and scholars through mentorship, academic development, collaboration and global learning opportunities."
      />

      <Section number="01" name="Who we are">
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-10">
          <h2 className="ru-h2 text-ru-navy lg:col-span-5">Making meaningful research more accessible.</h2>
          <div className="space-y-5 lg:col-span-5 lg:pt-2">
            <p className="ru-lead">
              We bring together experienced mentors, academic advisors, research associates and aspiring researchers to
              share knowledge, learn by doing and work on research together.
            </p>
            <p>
              From research ideas and methodology to data analysis, academic writing, manuscript preparation and
              publication guidance, our initiatives support people at different stages of their academic development.
            </p>
            <p>
              We believe research is about more than publishing papers. It is about asking important questions,
              developing critical thinking, generating reliable knowledge and finding solutions to real-world problems.
            </p>
          </div>
        </div>
      </Section>

      <Section number="02" name="Mission and vision" tone="mist">
        <div className="grid gap-x-14 gap-y-14 lg:grid-cols-10">
          <div className="lg:col-span-5">
            <h2 className="ru-h2 text-ru-navy">Our mission</h2>
            <p className="ru-lead mt-6">
              To empower aspiring researchers and scholars by providing accessible research education, structured
              mentorship, practical academic support and opportunities for meaningful collaboration.
            </p>
            <ul className="mt-8 border-t-2 border-ru-navy">
              {missionPoints.map((point) => (
                <li key={point} className="border-b border-ru-line py-3.5">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="ru-h2 text-ru-navy">Our vision</h2>
            <p className="ru-lead mt-6">
              To build a globally connected research community where knowledge, opportunities and academic guidance are
              accessible to everyone.
            </p>
            <p className="mt-5">
              We aspire to contribute to a future in which researchers from diverse backgrounds can collaborate,
              innovate and create meaningful contributions to science, education and society.
            </p>
            <blockquote className="ru-dark mt-10 bg-ru-navy p-8 text-white sm:p-10">
              <p className="font-ru-display text-[clamp(1.25rem,1.1rem+0.8vw,1.65rem)] leading-[1.5] tracking-[-0.015em]">
                A world where curiosity has the opportunity to become meaningful scientific contribution.
              </p>
            </blockquote>
          </div>
        </div>
      </Section>

      <Section number="03" name="Leadership">
        <h2 className="ru-h2 text-ru-navy">The people behind our vision</h2>
        <div className="mt-12 space-y-20 lg:mt-16 lg:space-y-28">
          <Message
            heading="A message from our founder"
            name={founder?.name ?? "Anichur Rahman"}
            role="Founder & Chief Executive Officer"
            member={founder}
            paragraphs={founderMessage}
          />
          <Message
            heading="A message from our COO"
            name={coo?.name ?? "Md. Abul Ala Moududi"}
            role="Chief Operating Officer"
            member={coo}
            paragraphs={cooMessage}
            flipped
          />
        </div>
      </Section>

      <Section number="04" name="How we work" tone="navy">
        <h2 className="ru-h2 max-w-[24ch]">From a first question to a finished contribution.</h2>
        <ol className="mt-12 grid border-t-2 border-white/60 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {journey.map((step, index) => (
            <li key={step.name} className="border-b border-white/20 py-8 sm:pr-10">
              <p className="ru-h3">
                <span className="mr-3 text-ru-rose">{index + 1}</span>
                {step.name}
              </p>
              <p className="mt-3 text-white/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section number="05" name="Our commitment">
        <h2 className="ru-h2 max-w-[24ch] text-ru-navy">Research built on integrity and responsibility.</h2>
        <dl className="mt-10 grid gap-x-14 border-t-2 border-ru-navy lg:mt-14 lg:grid-cols-2">
          {commitments.map((item) => (
            <div key={item.name} className="border-b border-ru-line py-7">
              <dt className="ru-h3 text-ru-navy">{item.name}</dt>
              <dd className="mt-2.5 text-ru-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {members.length > 0 && (
        <Section number="06" name="People" tone="mist">
          <h2 className="ru-h2 max-w-[24ch] text-ru-navy">One team with different strengths.</h2>
          <Reveal className="mt-10 lg:mt-14">
            <dl className="grid grid-cols-2 border-t-2 border-ru-navy sm:grid-cols-3 lg:grid-cols-5">
              {groupByRole(members).map((role) => (
                <div key={role.key} className="flex flex-col-reverse justify-end border-b border-ru-line py-6 pr-4">
                  <dt className="mt-3 text-ru-muted">{role.members.length === 1 ? role.key : role.many}</dt>
                  <dd className="font-ru-display text-[clamp(2.5rem,2rem+1.6vw,3.6rem)] leading-none tracking-[-0.035em] text-ru-navy">
                    {role.members.length}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <MoreLink href="/team-members" className="mt-8 text-ru-navy">
            Meet everyone
          </MoreLink>
        </Section>
      )}

      <section className="ru-dark bg-ru-navy-deep py-16 text-white lg:py-24">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <h2 className="ru-h2 max-w-[22ch]">Your research journey starts with curiosity.</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services" tone="light">
              Explore our services
            </ButtonLink>
            <ButtonLink href="/contact" tone="outline-light">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
