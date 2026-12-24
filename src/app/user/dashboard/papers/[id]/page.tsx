import { PaperScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Edit paper" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <PaperScreen id={(await params).id} />;
}
