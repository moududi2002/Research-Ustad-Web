import AuthFrame from "@/components/auth/AuthFrame";
import { ResetForm } from "@/components/auth/AuthForms";
import type { Metadata } from "next";

// The address holds a one-time token, so it is not passed on to other sites.
export const metadata: Metadata = { title: "Set a new password", robots: { index: false }, referrer: "no-referrer" };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return (
    <AuthFrame film="field-security" title="Set a new password." lead="Choose one you do not use anywhere else.">
      <ResetForm email={String(params.email ?? "")} token={String(params.token ?? "")} />
    </AuthFrame>
  );
}
