import { getOwnOverview } from "@/lib/admin/data";
import { plural } from "@/lib/format";
import { FilePlus2, PenLine, UserRound } from "lucide-react";
import Link from "next/link";
import Greeting from "../overview/Greeting";
import StateTag from "../StateTag";
import { actionClass, LoadError, Panel } from "../ui";

const base = "/user/dashboard";

/** First page of a member: what they sent in, and where they appear on the website. */
export default async function MemberOverview() {
  const { name, authored, citations, papers, posts, missing } = await getOwnOverview();
  const sent = [
    ...papers.items.map((paper) => ({ ...paper, kind: "Paper", href: `${base}/papers/${paper.id}` })),
    ...posts.items.map((post) => ({ ...post, kind: "Blog post", href: `${base}/blog/${post.id}` })),
  ];
  const open = sent.filter((item) => item.state !== "approved");
  const waiting = sent.filter((item) => item.state === "pending").length;
  const error = papers.error || posts.error;

  const figures = [
    { name: "Papers on your profile", value: authored.length },
    { name: "Citations", value: citations },
    { name: "Papers added by you", value: papers.items.length, href: `${base}/papers` },
    { name: "Blog posts", value: posts.items.length, href: `${base}/blog` },
  ];

  return (
    <>
      <Greeting name={name}>
        {waiting ? `${plural(waiting, "entry", "entries")} of yours ${waiting === 1 ? "is" : "are"} waiting for approval.` : "Share a paper or write for the blog. An admin reads it before it goes online."}
      </Greeting>
      <ul className="grid grid-cols-2 border-l border-ru-line bg-white lg:grid-cols-4">
        {figures.map((item) => (
          <li key={item.name} className="border-b border-r border-ru-line">
            <Figure {...item} />
          </li>
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <Link href={`${base}/papers/new`} className={actionClass("navy", "min-h-14")}>
              <FilePlus2 aria-hidden className="size-5" />
              Add a paper
            </Link>
            <Link href={`${base}/blog/new`} className={actionClass("line", "min-h-14")}>
              <PenLine aria-hidden className="size-5" />
              Write a post
            </Link>
            <Link href={`${base}/profile`} className={actionClass("line", "min-h-14")}>
              <UserRound aria-hidden className="size-5" />
              Edit your profile
            </Link>
          </div>
          <Panel title="Not on the website yet">
            {error ? (
              <LoadError message={error} />
            ) : open.length === 0 ? (
              <p className="text-ru-muted">{sent.length ? "Everything you added is on the website." : "You have not added anything yet."}</p>
            ) : (
              <ul className="-my-3">
                {open.map((item) => (
                  <li key={item.id} className="border-b border-ru-line last:border-b-0">
                    <Link href={item.href} className="group block py-3 leading-snug">
                      <span className="line-clamp-2 font-semibold text-ru-navy">
                        <span className="ru-hoverline">{item.title}</span>
                      </span>
                      <span className="mt-1.5 flex items-center gap-3 text-[0.875rem] text-ru-muted">
                        <StateTag state={item.state} />
                        {item.kind}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          {authored.length > 0 && (
            <Panel title="Papers on your profile" text="Approved papers that name you as an author.">
              <ul className="-my-3">
                {authored.slice(0, 8).map((paper) => (
                  <li key={paper.id} className="border-b border-ru-line last:border-b-0">
                    <a href={`/paper/${paper.id}`} target="_blank" className="group block py-3 leading-snug">
                      <span className="line-clamp-2 font-semibold text-ru-navy">
                        <span className="ru-hoverline">{paper.title}</span>
                      </span>
                      <span className="mt-0.5 block text-[0.9375rem] text-ru-muted">{[paper.venue, paper.year || ""].filter(Boolean).join(", ")}</span>
                    </a>
                  </li>
                ))}
              </ul>
              {authored.length > 8 && <p className="mt-5 text-[0.9375rem] text-ru-muted">And {authored.length - 8} more on your public profile.</p>}
            </Panel>
          )}
        </div>

        {missing.length > 0 && (
          <Panel title="Complete your profile" text="Visitors look for these first. Still missing:">
            <ul className="space-y-2">
              {missing.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span aria-hidden className="size-2.5 shrink-0 rounded-full border-2 border-ru-gold" />
                  {item.replace(/^./, (letter) => letter.toUpperCase())}
                </li>
              ))}
            </ul>
            <Link href={`${base}/profile`} className={actionClass("navy", "mt-6")}>
              Add them now
            </Link>
          </Panel>
        )}
      </div>
    </>
  );
}

function Figure({ name, value, href }: { name: string; value: number; href?: string }) {
  const content = (
    <>
      <span className="font-ru-display text-[2rem] leading-none tracking-[-0.03em] text-ru-navy">{value.toLocaleString("en-US")}</span>
      <span className="mt-2 text-[0.9375rem] leading-snug text-ru-muted">{href ? <span className="ru-hoverline">{name}</span> : name}</span>
    </>
  );
  const shape = "flex h-full flex-col px-5 py-5";
  return href ? (
    <Link href={href} className={`${shape} group transition-colors hover:bg-[#f7faff]`}>
      {content}
    </Link>
  ) : (
    <div className={shape}>{content}</div>
  );
}
