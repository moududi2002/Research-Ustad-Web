import MemberOverview from "@/components/admin/member/MemberOverview";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Overview" };

export default function Page() {
  return <MemberOverview />;
}
