import { PostsScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default function Page() {
  return <PostsScreen />;
}
