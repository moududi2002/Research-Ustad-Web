import { ProfileScreen } from "@/components/admin/screens";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "My profile" };

export default function Page() {
  return <ProfileScreen />;
}
