import Overview from "@/components/admin/overview/Overview";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Overview" };

export default function Page() {
  return <Overview />;
}
