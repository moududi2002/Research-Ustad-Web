import PostList from "@/components/blog/PostList";
import { PageHeader, Wrap } from "@/components/ui/primitives";
import { getPosts } from "@/lib/data";
import type { Metadata } from "next";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on research, academic writing and publishing from the people at Research Ustad.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  return (
    <>
      <PageHeader
        film="pen"
        crumbs={[{ name: "News & Events" }, { name: "Blog" }]}
        title="Blog"
        lead="Notes on doing research, writing it up and getting it published, from the people at Research Ustad."
      />
      <Wrap className="py-14 lg:py-20">
        <PostList posts={await getPosts()} />
      </Wrap>
    </>
  );
}
