import Poster from "@/components/ui/Poster";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";
import Link from "next/link";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col bg-ru-mist">
      <Poster
        src={post.image}
        instead="book"
        alt=""
        sizes="(max-width: 640px) 92vw, 420px"
        className="aspect-[16/9] bg-[#dbe6f3] [&_img]:object-cover [&_img]:p-0"
      />
      <span className="flex grow flex-col p-6 sm:p-7">
        {post.category && <span className="text-[0.9375rem] font-semibold text-ru-gold-ink">{post.category}</span>}
        <span className="ru-h3 mt-1.5 text-ru-navy">
          <span className="ru-hoverline">{post.title}</span>
        </span>
        <span className="mt-3 text-[0.9688rem] text-ru-muted line-clamp-3">{post.excerpt}</span>
        <span className="mt-auto pt-5 text-[0.875rem]">{[post.author, formatDate(post.date)].filter(Boolean).join(", ")}</span>
      </span>
    </Link>
  );
}
