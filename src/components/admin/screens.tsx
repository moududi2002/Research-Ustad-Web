/*
 * Pages that admins and members share. An admin works on everything, a member
 * on what they added; the backend holds to that as well.
 */
import { session } from "@/lib/admin/api";
import { getBlogCategories, getCandidates, getOwnProfile, getPaperForEdit, getPapers, getPostForEdit, getPosts } from "@/lib/admin/data";
import { toField } from "@/lib/admin/dates";
import { dashboardPath } from "@/lib/session";
import { notFound } from "next/navigation";
import ApprovalPanel from "./ApprovalPanel";
import BackLink from "./BackLink";
import { NewPost, PostForm } from "./blog/PostForm";
import PostList from "./blog/PostList";
import Categories from "./Categories";
import DeleteItem from "./items/DeleteItem";
import { MemberForm } from "./members/MemberForm";
import { NewPaper, PaperForm } from "./papers/PaperForm";
import PaperList from "./papers/PaperList";
import { LoadError, PageTitle } from "./ui";
import ViewLink from "./ViewLink";

const viewer = async () => {
  const { id, role } = await session();
  return { id, role, admin: role !== "user", home: dashboardPath(role) };
};
const today = () => toField(new Date().toISOString());

/* ── Papers ─────────────────────────────────────────────── */

export async function PapersScreen() {
  const { admin, home } = await viewer();
  const { items, error } = await getPapers(admin);
  if (error) {
    return (
      <>
        <PageTitle title={admin ? "Papers" : "My papers"} />
        <LoadError message={error} />
      </>
    );
  }
  return <PaperList papers={items} base={`${home}/papers`} admin={admin} />;
}

export async function NewPaperScreen() {
  const { admin, home } = await viewer();
  return (
    <>
      <BackLink href={`${home}/papers`}>{admin ? "Papers" : "My papers"}</BackLink>
      <PageTitle title="Add a paper" text={admin ? undefined : "An admin reads it first. Then it appears on the website and on the profile of every author."} />
      <NewPaper candidates={await getCandidates()} base={`${home}/papers`} year={Number(today().slice(0, 4))} />
    </>
  );
}

export async function PaperScreen({ id }: { id: string }) {
  const { admin, home } = await viewer();
  const [found, candidates] = await Promise.all([getPaperForEdit(id, admin), getCandidates()]);
  if (!found) notFound();
  const { input, paper } = found;
  return (
    <>
      <BackLink href={`${home}/papers`}>{admin ? "Papers" : "My papers"}</BackLink>
      <PageTitle title={paper.title}>{paper.state === "approved" && <ViewLink href={`/paper/${id}`}>View paper page</ViewLink>}</PageTitle>
      <ApprovalPanel kind="paper" id={id} state={paper.state} by={paper.by} admin={admin} />
      <PaperForm id={id} initial={input} candidates={candidates} />
      <DeleteItem kind="papers" id={id} title={paper.title} />
    </>
  );
}

/* ── Blog ───────────────────────────────────────────────── */

export async function PostsScreen() {
  const { admin, home } = await viewer();
  const [{ items, error }, categories] = await Promise.all([getPosts(admin), admin ? getBlogCategories() : null]);
  if (error) {
    return (
      <>
        <PageTitle title={admin ? "Blog" : "My blog posts"} />
        <LoadError message={error} />
      </>
    );
  }
  return (
    <>
      <PostList posts={items} base={`${home}/blog`} admin={admin} />
      {categories && !categories.error && <Categories kind="blog" items={categories.items} />}
    </>
  );
}

export async function NewPostScreen() {
  const { admin, home } = await viewer();
  const { items, error } = await getBlogCategories();
  return (
    <>
      <BackLink href={`${home}/blog`}>{admin ? "Blog" : "My blog posts"}</BackLink>
      <PageTitle title="Write a post" text={admin ? undefined : "An admin reads it before it appears on the website."} />
      {error ? <LoadError message={error} /> : <NewPost categories={items} base={`${home}/blog`} today={today()} />}
    </>
  );
}

export async function PostScreen({ id }: { id: string }) {
  const { admin, home } = await viewer();
  const [found, categories] = await Promise.all([getPostForEdit(id, admin), getBlogCategories()]);
  if (!found) notFound();
  const { input, post } = found;
  return (
    <>
      <BackLink href={`${home}/blog`}>{admin ? "Blog" : "My blog posts"}</BackLink>
      <PageTitle title={post.title}>{post.state === "approved" && <ViewLink href={`/blog/${id}`}>View post</ViewLink>}</PageTitle>
      <ApprovalPanel kind="blog" id={id} state={post.state} by={post.by} admin={admin} />
      <PostForm id={id} initial={input} categories={categories.items} />
      <DeleteItem kind="blog" id={id} title={post.title} />
    </>
  );
}

/* ── Own profile ────────────────────────────────────────── */

export async function ProfileScreen() {
  const { id, role } = await viewer();
  const input = await getOwnProfile();
  return (
    <>
      <PageTitle title="My profile" text={role === "superAdmin" ? "The super admin is not listed on the People page." : "What visitors see on your page. Changes show at once."}>
        {role !== "superAdmin" && <ViewLink href={`/team-members/${id}`}>View public profile</ViewLink>}
      </PageTitle>
      {input ? <MemberForm id={id} own initial={input} designations={[]} /> : <LoadError title="Your profile could not be loaded." message="Reload the page to try again." />}
    </>
  );
}
