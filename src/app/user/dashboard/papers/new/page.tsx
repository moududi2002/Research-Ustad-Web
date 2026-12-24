import { NewPaperScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Add paper" };

export default function Page() {
  return <NewPaperScreen />;
}
