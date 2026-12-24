"use client";

import Poster from "@/components/ui/Poster";
import { buttonClass, EmptyNote } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";

const STEP = 8;

export default function PostList({ posts }: { posts: Post[] }) {
  const [category, setCategory] = useState("");
  const [shown, setShown] = useState(STEP);
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];
  const matching = posts.filter((post) => !category || post.category === category);

  if (posts.length === 0) return <EmptyNote title="No articles to show yet." />;

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by topic" className="mb-4 flex flex-wrap gap-x-8 gap-y-1">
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
      <ul className="border-t-2 border-ru-navy">
        {matching.slice(0, shown).map((post) => (
          <li key={post.id} className="border-b border-ru-line">
            <Link href={`/blog/${post.id}`} className="group grid gap-x-12 gap-y-6 py-9 lg:grid-cols-12 lg:py-11">
              <Poster src={post.image} alt="" sizes="(max-width: 1024px) 92vw, 410px" className="aspect-[16/9] lg:col-span-4" />
              <span className="block lg:col-span-8 lg:self-center">
                <span className="block text-[0.9375rem] text-ru-gold-ink">{post.category}</span>
                <span className="mt-2 block font-ru-display text-[clamp(1.35rem,1.2rem+0.8vw,1.85rem)] leading-tight tracking-[-0.02em] text-ru-navy">
                  <span className="ru-hoverline">{post.title}</span>
                </span>
                <span className="mt-3 block max-w-[42rem] text-ru-muted">{post.excerpt}</span>
                <span className="mt-4 block text-[0.9375rem]">
                  {[post.author, formatDate(post.date)].filter(Boolean).join(", ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown < matching.length && (
        <button type="button" onClick={() => setShown(shown + STEP)} className={buttonClass("outline", "mt-10 w-full cursor-pointer sm:w-auto")}>
          Show more articles
        </button>
      )}
    </>
  );
}
