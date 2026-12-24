import Cover from "@/components/blog/Cover";
import PostCard from "@/components/blog/PostCard";
import JsonLd from "@/components/ui/JsonLd";
import { MoreLink, PageHeader, Wrap } from "@/components/ui/primitives";
import { getPost, getPosts, memberPath } from "@/lib/data";
import { formatDate, summary } from "@/lib/format";
import { absolute, organization, shareImage, shareMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

type Props = { params: Promise<{ id: string }> };

// Each page is built on its first visit and refreshed at most once a minute
export const revalidate = 60;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Article not found" };
  return shareMeta({
    title: post.title,
    description: summary(post.excerpt) || `${post.title}, an article from Research Ustad.`,
    path: `/blog/${post.slug}`,
    image: shareImage("blog", post.slug),
    type: "article",
    published: post.date,
    changed: post.updated,
    authors: post.author ? [post.author] : undefined,
  });
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();
  // Addresses with the id lead to the one with the title
  if (post.slug !== id) permanentRedirect(`/blog/${post.slug}`);
  const minutes = Math.max(1, Math.round(post.html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length / 220));
  const others = (await getPosts()).filter((other) => other.id !== post.id).slice(0, 3);

  return (
    <article>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: summary(post.excerpt) || undefined,
          url: absolute(`/blog/${post.slug}`),
          mainEntityOfPage: absolute(`/blog/${post.slug}`),
          image: post.image ?? absolute(shareImage("blog", post.slug)),
          datePublished: post.date,
          dateModified: post.updated,
          inLanguage: "en",
          articleSection: post.category || undefined,
          author: post.author
            ? { "@type": "Person", name: post.author, url: post.authorId ? absolute(await memberPath(post.authorId)) : undefined }
            : organization,
          publisher: organization,
        }}
      />
      <PageHeader
        film="pen"
        size="title"
        crumbs={[{ name: "Blog", href: "/blog" }, { name: post.title }]}
        kicker={post.category}
        title={post.title}
      >
        <p className="mt-6 text-white/85">
          {post.authorId ? (
            <Link href={await memberPath(post.authorId)} className="ru-link font-semibold text-white">
              {post.author}
            </Link>
          ) : (
            post.author
          )}
          {post.author && post.date && ", "}
          {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
          <span className="block text-white/75">{minutes} min read</span>
        </p>
      </PageHeader>
      <Wrap className="py-14 lg:py-20">
        {post.image && (
            <Cover src={post.image} />
          )}
        <div className="mx-auto max-w-[46rem]">
          <div className="ru-prose text-[1.125rem] leading-[1.8]" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
        <p className="mx-auto mt-14 max-w-[46rem] border-t border-ru-line pt-5">
          <MoreLink href="/blog" className="text-ru-navy">
            All articles
          </MoreLink>
        </p>
      </Wrap>
      {others.length > 0 && (
        <section className="bg-ru-mist py-16 lg:py-24">
          <Wrap>
            <h2 className="ru-h2 text-ru-navy">More articles</h2>
            <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <li key={other.id} className="[&>a]:bg-white">
                  <PostCard post={other} />
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}
    </article>
  );
}
