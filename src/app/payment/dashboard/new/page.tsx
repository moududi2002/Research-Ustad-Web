import { PageTitle } from "@/components/admin/ui";
import LinkForm from "@/components/payment/LinkForm";
import { getCourses } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "New payment link" };

export default async function Page() {
  // Only suggestions: without them the form works as well
  const courses = await getCourses().catch(() => []);
  return (
    <>
      <PageTitle title="New payment link" text="The customer opens the link and pays by card, mobile banking or bank." />
      <LinkForm courses={courses.map(({ title, fee }) => ({ title, fee }))} />
    </>
  );
}
