import { PapersScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Papers" };

export default function Page() {
  return <PapersScreen />;
}
