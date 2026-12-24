import { PostScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Edit post" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <PostScreen id={(await params).id} />;
}
