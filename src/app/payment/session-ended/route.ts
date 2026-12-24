import { PAYMENT_COOKIE } from "@/lib/payment/session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/** The session is over (it lasts two hours): forget it here too, then ask to sign in again. */
export async function GET() {
  (await cookies()).delete({ name: PAYMENT_COOKIE, path: "/payment" });
  redirect("/payment/login?ended=1");
}
