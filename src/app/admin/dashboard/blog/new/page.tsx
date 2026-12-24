import { NewPostScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Write a post" };

export default function Page() {
  return <NewPostScreen />;
}
