import AuthFrame from "@/components/auth/AuthFrame";
import { PaymentLoginForm } from "@/components/auth/AuthForms";
import { PAYMENT_COOKIE, PAYMENT_HOME, paymentSessionOpen } from "@/lib/payment/session";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Payment login", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (paymentSessionOpen((await cookies()).get(PAYMENT_COOKIE)?.value)) redirect(PAYMENT_HOME);
  return (
    <AuthFrame title="Payments." lead="Make payment links and see what has been paid through PayStation." film="coins">
      <PaymentLoginForm ended={(await searchParams).ended === "1"} />
    </AuthFrame>
  );
}
