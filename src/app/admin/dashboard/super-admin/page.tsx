import SuperAdmin from "@/components/admin/SuperAdmin";
import { LoadError } from "@/components/admin/ui";
import { session } from "@/lib/admin/api";
import { getAdminMembers, getMe } from "@/lib/admin/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Super admin" };

export default async function Page() {
  const { role } = await session();
  if (role !== "superAdmin") notFound();
  const [{ items, error }, me] = await Promise.all([getAdminMembers(), getMe()]);
  return error ? <LoadError message={error} /> : <SuperAdmin name={me?.name ?? ""} members={items} />;
}
