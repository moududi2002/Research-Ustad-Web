import PostList from "@/components/blog/PostList";
import PaperCards from "@/components/papers/PaperCards";
import JsonLd from "@/components/ui/JsonLd";
import { Heading, PageHeader, Wrap } from "@/components/ui/primitives";
import { getPosts, getPublishedPapers } from "@/lib/data";
import { itemList, pageMeta } from "@/lib/seo";

export const revalidate = 60;
export const metadata = pageMeta("/blog");

export default async function BlogPage() {
  const [posts, papers] = await Promise.all([getPosts(), getPublishedPapers()]);
  return (
    <>
      <JsonLd data={itemList(posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })))} />
      <PageHeader
        film="pen"
        crumbs={[{ name: "News & Events" }, { name: "Blog" }]}
        title="Blog"
        lead="Notes on doing research, writing it up and getting it published, from the people at Research Ustad."
      />
      <Wrap className="py-14 lg:py-20">
        <PostList posts={posts} />
      </Wrap>
      {papers.length > 0 && (
        <section className="bg-ru-mist py-16 lg:py-24">
          <Wrap>
            <Heading link={{ name: "All publications", href: "/published" }}>Read the research itself.</Heading>
            <PaperCards papers={papers.slice(0, 3)} className="mt-9" />
          </Wrap>
        </section>
      )}
    </>
  );
}
