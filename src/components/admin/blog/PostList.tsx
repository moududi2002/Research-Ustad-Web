"use client";

import type { AdminPost, Approval } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { formatDate, plural } from "@/lib/format";
import { ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Picture from "../Picture";
import StateTag from "../StateTag";
import { actionClass, PageTitle } from "../ui";

const tabs: { key: "" | Approval; name: string }[] = [
  { key: "", name: "All" },
  { key: "pending", name: "Waiting" },
  { key: "approved", name: "On the website" },
  { key: "rejected", name: "Declined" },
];

export default function PostList({ posts, base, admin }: { posts: AdminPost[]; base: string; admin: boolean }) {
  const [tab, setTab] = useState<"" | Approval>("");
  const shown = posts.filter((post) => !tab || post.state === tab);
  const has = tabs.filter(({ key }) => !key || posts.some((post) => post.state === key));

  return (
    <>
      <PageTitle title={admin ? "Blog" : "My blog posts"} text={`${plural(posts.length, "post")}${admin ? "" : " written by you"}.`}>
        <Link href={`${base}/new`} className={actionClass("navy")}>
          <Plus aria-hidden className="size-4.5" />
          Add post
        </Link>
      </PageTitle>
      {has.length > 2 && (
        <div role="group" aria-label="Show by state" className="-mt-2 mb-5 flex flex-wrap gap-x-7 gap-y-1">
          {has.map(({ key, name }) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors",
                tab === key ? "border-ru-gold text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {posts.length === 0 ? (
        <p className="border border-ru-line bg-white px-6 py-12 text-center text-ru-muted">
          {admin ? "There is no post yet." : "You have not written a post yet. It appears on the website after an admin has approved it."}
        </p>
      ) : (
        <ul className="border-x border-t border-ru-line bg-white">
          {shown.map((post) => (
            <li key={post.id} className="border-b border-ru-line">
              <Link href={`${base}/${post.id}`} className="group flex items-center gap-4 p-4 transition-colors hover:bg-[#f7faff] sm:gap-6 sm:p-5">
                <Picture src={post.image} className="size-16 sm:h-20 sm:w-32" />
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="line-clamp-2 font-semibold text-ru-navy">{post.title}</span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9375rem] text-ru-muted">
                    <StateTag state={post.state} />
                    {[post.category, admin && post.by, formatDate(post.date, "short")].filter(Boolean).map((fact) => (
                      <span key={String(fact)}>{fact}</span>
                    ))}
                  </span>
                </span>
                <ChevronRight aria-hidden className="size-5 shrink-0 text-[#7f8fa9] transition-transform group-hover:translate-x-1 group-hover:text-ru-navy" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
