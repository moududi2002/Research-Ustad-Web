import { getMe } from "@/lib/admin/data";
import { session } from "@/lib/admin/api";
import type { ReactNode } from "react";
import Shell from "./Shell";

/** The dashboard's frame, with the person who is signed in. */
export default async function Frame({ children }: { children: ReactNode }) {
  const { role, email } = await session();
  const me = await getMe();
  return <Shell user={{ name: me?.name || email, photo: me?.photo, role }}>{children}</Shell>;
}
