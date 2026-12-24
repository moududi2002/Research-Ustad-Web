import { Breadcrumbs, MoreLink, Wrap } from "@/components/ui/primitives";
import { getPost, getPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${id}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();
  const others = (await getPosts()).filter((other) => other.id !== post.id).slice(0, 4);

  return (
    <article>
      <header className="border-b border-ru-line bg-ru-mist">
        <Wrap className="pb-12 pt-8 lg:pb-16 lg:pt-10">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: post.title }]} />
          {post.category && <p className="mt-12 font-semibold text-ru-rose-ink lg:mt-16">{post.category}</p>}
          <h1 className="ru-title mt-3 max-w-[32ch] text-ru-navy">{post.title}</h1>
          <p className="mt-6">
            {post.authorId ? (
              <Link href={`/team-members/${post.authorId}`} className="ru-link font-semibold text-ru-navy">
                {post.author}
              </Link>
            ) : (
              post.author
            )}
            {post.author && post.date && ", "}
            {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
          </p>
        </Wrap>
      </header>
      <Wrap className="py-14 lg:py-20">
        <div className="mx-auto max-w-[46rem]">
          {post.image && (
            <Image
              src={post.image}
              alt=""
              width={1472}
              height={828}
              priority
              sizes="(max-width: 800px) 92vw, 736px"
              className="mb-12 h-auto w-full bg-[#e9eff5]"
            />
          )}
          <div className="ru-prose text-[1.125rem] leading-[1.8]" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
        <div className="mx-auto mt-16 max-w-[46rem] border-t-2 border-ru-navy pt-6">
          {others.length > 0 && (
            <>
              <h2 className="ru-h3 text-ru-navy">More articles</h2>
              <ul className="mt-3">
                {others.map((other) => (
                  <li key={other.id} className="border-b border-ru-line">
                    <Link href={`/blog/${other.id}`} className="group block py-4">
                      <span className="ru-hoverline font-semibold leading-snug text-ru-navy">{other.title}</span>
                      <span className="mt-1 block text-[0.9375rem] text-ru-muted">{formatDate(other.date)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <MoreLink href="/blog" className="mt-4 text-ru-navy">
            All articles
          </MoreLink>
        </div>
      </Wrap>
    </article>
  );
}
