"use client";

import Poster from "@/components/ui/Poster";
import { buttonClass, EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";
import PostCard from "./PostCard";

const STEP = 9;

export default function PostList({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState("");
  const [shown, setShown] = useState(STEP);
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];
  const [lead, ...others] = posts.filter((post) => !category || post.category === category);

  if (posts.length === 0) return <EmptyNote title="No articles to show yet." />;

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by topic" className="mb-7 flex flex-wrap gap-x-8 gap-y-1">
          {["", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setShown(STEP);
              }}
              className={cn(
                "min-h-11 cursor-pointer border-b-[3px] text-[0.9375rem] font-semibold transition-colors",
                category === name ? "border-ru-gold text-ru-navy" : "border-transparent text-ru-muted hover:text-ru-navy"
              )}
            >
              {name || "All articles"}
            </button>
          ))}
        </div>
      )}
      {lead && (
        <article>
          <Link href={`/blog/${lead.slug}`} className="group grid border-t-[3px] border-ru-gold bg-ru-mist lg:grid-cols-12">
            <Poster
              src={lead.image}
              instead="book"
              alt=""
              sizes="(max-width: 1024px) 92vw, 760px"
              className="aspect-[16/9] w-full self-center bg-[#dbe6f3] lg:col-span-7 [&_img]:p-0"
            />
            <span className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <span className="text-[0.9375rem] font-semibold text-ru-gold-ink">{lead.category}</span>
              <span role="heading" aria-level={2} className="ru-title mt-2 text-ru-navy">
                <span className="ru-hoverline">{lead.title}</span>
              </span>
              <span className="mt-4 text-ru-muted line-clamp-5">{lead.excerpt}</span>
              <span className="mt-6 text-[0.9375rem]">{[lead.author, formatDate(lead.date)].filter(Boolean).join(", ")}</span>
              <span className="ru-link mt-6 self-start font-semibold text-ru-navy">Read the article</span>
            </span>
          </Link>
        </article>
      )}
      {others.length > 0 && (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.slice(0, shown).map((post) => (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
      {shown < others.length && (
        <button type="button" onClick={() => setShown(shown + STEP)} className={buttonClass("outline", "mt-10 w-full cursor-pointer sm:w-auto")}>
          Show more articles
        </button>
      )}
    </>
  );
}
