import { ROLE_COOKIE, TOKEN_COOKIE } from "@/lib/session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** The backend no longer accepts this sign-in: forget it here too, then ask to sign in again. */
export async function GET() {
  const jar = await cookies();
  jar.delete(TOKEN_COOKIE);
  jar.delete(ROLE_COOKIE);
  redirect("/login");
}
