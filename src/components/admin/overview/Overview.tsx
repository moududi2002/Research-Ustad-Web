import { getMe, getOverview } from "@/lib/admin/data";
import { formatDate, plural } from "@/lib/format";
import Image from "next/image";
import Link from "next/link";
import Thumb from "../Thumb";
import { LoadError, Panel } from "../ui";
import Waiting from "./Waiting";

const greeting = () => {
  const hour = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Dhaka" }));
  return hour >= 4 && hour < 12 ? "Good morning" : hour >= 12 && hour < 17 ? "Good afternoon" : "Good evening";
};

export default async function Overview() {
  const [me, data] = await Promise.all([getMe(), getOverview()]);
  const { counts, waiting } = data;
  const papers = waiting.filter((entry) => entry.kind === "paper").length;
  const posts = waiting.length - papers;
  const parts = [papers && plural(papers, "paper"), posts && plural(posts, "blog post")].filter(Boolean);

  const figures = [
    { name: "Team members", value: counts.members, href: "/admin/dashboard/members" },
    { name: "Papers", value: counts.papers, href: "/allpapers" },
    { name: "Achievements", value: counts.achievements, href: "/admin/dashboard/achievements" },
    { name: "Conferences", value: counts.conferences, href: "/admin/dashboard/conferences" },
    { name: "Courses", value: counts.courses, href: "/admin/dashboard/courses" },
    { name: "Events", value: counts.events, href: "/admin/dashboard/events" },
    { name: "Blog posts", value: counts.posts, href: "/blog" },
  ];

  return (
    <>
      <header className="ru-dark relative overflow-hidden bg-ru-navy text-white">
        <Image
          src="/film/flock.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1250px"
          className="object-cover object-right opacity-40 sm:opacity-70 [mask-image:linear-gradient(90deg,transparent_18%,#000_70%)]"
        />
        <div className="relative px-6 py-9 sm:px-9 sm:py-12">
          <h1 className="max-w-[30ch] font-ru-display text-[clamp(1.65rem,1.3rem+1.5vw,2.5rem)] leading-[1.2] tracking-[-0.022em]">
            {greeting()}
            {me?.name && `, ${me.name}`}.
          </h1>
          <p className="mt-3 max-w-[34rem] text-white/85">
            {parts.length
              ? `${parts.join(" and ")} from members ${waiting.length === 1 ? "is" : "are"} waiting for your approval.`
              : "Everything that members sent in has been answered."}
          </p>
        </div>
      </header>

      <ul className="grid grid-cols-2 border-l border-ru-line bg-white sm:grid-cols-4 xl:grid-cols-7">
        {figures.map((item) => (
          <li key={item.name} className="border-b border-r border-ru-line">
            <Link href={item.href} className="group flex h-full flex-col px-5 py-5 transition-colors hover:bg-[#f7faff]">
              <span className="font-ru-display text-[2rem] leading-none tracking-[-0.03em] text-ru-navy">{item.value ?? "–"}</span>
              <span className="mt-2 text-[0.9375rem] text-ru-muted">
                <span className="ru-hoverline">{item.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <Panel title="Waiting for approval">
          {data.waitingError ? <LoadError message={data.waitingError} /> : <Waiting entries={waiting} />}
        </Panel>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-1">
          {data.perYear.length > 0 && (
            <Panel title="Papers by year">
              <Years years={data.perYear} />
            </Panel>
          )}
          {data.newMembers.length > 0 && (
            <Panel title="Newest members">
              <ul className="-my-2">
                {data.newMembers.map((member) => (
                  <li key={member.id} className="border-b border-ru-line last:border-b-0">
                    <Link href={`/admin/dashboard/members/${member.id}`} className="group flex items-center gap-3.5 py-2.5">
                      <Thumb src={member.photo} name={member.name} className="size-10" />
                      <span className="min-w-0 leading-snug">
                        <span className="block truncate font-semibold text-ru-navy">
                          <span className="ru-hoverline">{member.name}</span>
                        </span>
                        <span className="text-[0.875rem] text-ru-muted">
                          {member.designation}, since {formatDate(member.joined, "short")}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}

/** One series on one scale, each bar with its number, so it needs neither axis nor legend. */
function Years({ years }: { years: { year: number; papers: number }[] }) {
  const most = Math.max(...years.map((item) => item.papers), 1);
  return (
    <ol className="flex h-48 items-end gap-1 sm:gap-1.5">
      {years.map((item) => (
        <li key={item.year} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center text-[0.8125rem] tabular-nums sm:text-[0.875rem]">
          <span className="font-semibold text-ru-navy">
            {item.papers}
            <span className="sr-only"> papers in </span>
          </span>
          <span aria-hidden className="mx-auto mt-1 w-full max-w-9 rounded-t-[4px] bg-ru-blue" style={{ height: `${(item.papers / most) * 72}%`, minHeight: 2 }} />
          <span className="mt-1.5 border-t border-ru-line pt-1.5 text-ru-muted">{item.year}</span>
        </li>
      ))}
    </ol>
  );
}
