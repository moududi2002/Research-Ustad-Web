import { PapersScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "My papers" };

export default function Page() {
  return <PapersScreen />;
}
