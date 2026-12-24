import Numbers from "@/components/about/Numbers";
import HeroFilm from "@/components/ui/HeroFilm";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import {
  getAchievements,
  getConferences,
  getCourses,
  getMembers,
  getOngoingPapers,
  getPublishedPapers,
} from "@/lib/data";
import { officersOf } from "@/lib/people";
import type { Member } from "@/lib/types";
import { Check } from "lucide-react";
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

/** A message set as text: the opening line large, the rest beneath it. */
function Message({
  heading,
  name,
  role,
  member,
  paragraphs,
}: {
  heading: string;
  name: string;
  role: string;
  member?: Member;
  paragraphs: string[];
}) {
  const [opening, ...rest] = paragraphs;
  return (
    <article className="flex flex-col border-t-[3px] border-ru-gold bg-white p-7 sm:p-10 lg:p-12">
      <h3 className="font-semibold text-ru-gold-ink">{heading}</h3>
      <p className="mt-5 font-ru-display text-[clamp(1.25rem,1.1rem+0.6vw,1.55rem)] leading-[1.5] tracking-[-0.015em] text-ru-navy">
        {opening}
      </p>
      <div className="mt-6 space-y-4">
        {rest.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>
      <p className="mt-auto pt-8 font-semibold text-ru-navy">
        {member ? (
          <Link href={`/team-members/${member.id}`} className="ru-link">
            {name}
          </Link>
        ) : (
          name
        )}
      </p>
      <p className="text-ru-muted">{role}</p>
    </article>
  );
}

export default async function AboutPage() {
  const [members, papers, ongoing, achievements, conferences, courses] = await Promise.all([
    getMembers(),
    getPublishedPapers(),
    getOngoingPapers(),
    getAchievements(),
    getConferences(),
    getCourses(),
  ]);
  const officers = officersOf(members);
  const founder = officers.find((member) => /founder|ceo/i.test(member.title));
  const coo = officers.find((member) => member !== founder && /coo|operating/i.test(member.title));

  return (
    <>
      <PageHeader
        film="tree"
        crumbs={[{ name: "About" }]}
        title="A place where curiosity becomes research."
        lead="We are an interdisciplinary research organization that helps students, aspiring researchers and scholars through mentorship, academic development, collaboration and global learning opportunities."
      />

      <Wrap className="grid gap-x-16 gap-y-8 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="ru-h2 text-ru-navy lg:col-span-5">Making meaningful research more accessible.</h2>
        <div className="space-y-5 lg:col-span-7 lg:pt-1.5">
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
      </Wrap>

      <Numbers
        papers={papers}
        members={members}
        ongoing={ongoing.length}
        achievements={achievements.length}
        conferences={conferences.length}
        courses={courses.length}
      />

      <Wrap className="py-20 lg:py-28">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="ru-h2 text-ru-navy">Our mission</h2>
            <p className="ru-lead mt-6">
              To empower aspiring researchers and scholars by providing accessible research education, structured
              mentorship, practical academic support and opportunities for meaningful collaboration.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-7 lg:pt-2">
            {missionPoints.map((point) => (
              <li key={point} className="flex gap-4">
                <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ru-gold text-ru-navy-deep">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid lg:mt-24 lg:grid-cols-12">
          <div className="ru-dark relative min-h-[17rem] overflow-hidden bg-ru-navy sm:min-h-[22rem] lg:col-span-6">
            <HeroFilm
              film="globe"
              lazy
              className="inset-0 object-cover object-right"
              buttonClassName="bottom-4 left-4 sm:left-4 lg:bottom-4 lg:left-4"
            />
          </div>
          <div className="bg-ru-gold p-7 text-ru-navy-deep sm:p-10 lg:col-span-6 lg:p-14">
            <h2 className="ru-h2">Our vision</h2>
            <p className="ru-lead mt-6">
              To build a globally connected research community where knowledge, opportunities and academic guidance are
              accessible to everyone.
            </p>
            <p className="mt-5">
              We aspire to contribute to a future in which researchers from diverse backgrounds can collaborate,
              innovate and create meaningful contributions to science, education and society.
            </p>
          </div>
        </div>
      </Wrap>

      <section className="border-t border-ru-line">
        <Wrap className="grid gap-x-10 gap-y-6 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <h2 className="ru-h2 max-w-[18ch] text-ru-navy">From a first question to a finished contribution.</h2>
              <div className="relative mt-4 aspect-[6/5] max-w-[36rem]">
                <HeroFilm
                  film="stairs"
                  lazy
                  className="inset-0 object-contain"
                  buttonClassName="bottom-0 left-0 border-ru-navy/30 bg-white text-ru-navy hover:border-ru-navy hover:bg-ru-navy hover:text-white sm:left-0 lg:bottom-0 lg:left-0"
                />
              </div>
            </div>
          </div>
          <ol className="lg:col-span-6">
            {journey.map((step, index) => (
              <li key={step.name} className="group/step relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-11 last:pb-0 sm:gap-x-7">
                <span
                  aria-hidden
                  className="absolute bottom-0 left-7 top-14 w-px bg-ru-line group-last/step:hidden"
                />
                <span className="grid size-14 place-items-center rounded-full bg-ru-navy font-ru-display text-[1.375rem] text-ru-gold">
                  {index + 1}
                </span>
                <div className="pt-2.5">
                  <h3 className="ru-title text-ru-navy">{step.name}</h3>
                  <p className="mt-2.5 max-w-[30rem] text-ru-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section className="ru-dark overflow-hidden bg-ru-navy-deep text-white">
        <Wrap className="grid gap-x-14 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
          <h2 className="ru-h2 lg:col-span-4">Research built on integrity and responsibility.</h2>
          <dl className="grid gap-x-12 gap-y-11 sm:grid-cols-2 lg:col-span-8">
            {commitments.map((item) => (
              <div key={item.name} className="border-l-[3px] border-ru-gold pl-6">
                <dt className="ru-h3">{item.name}</dt>
                <dd className="mt-2.5 text-white/80">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section className="bg-ru-mist py-20 lg:py-28">
        <Wrap>
          <h2 className="ru-h2 text-ru-navy">In their own words</h2>
          <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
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
            />
          </div>
        </Wrap>
      </section>
    </>
  );
}
