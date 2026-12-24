import AuthFrame from "@/components/auth/AuthFrame";
import { LoginForm } from "@/components/auth/AuthForms";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return (
    <AuthFrame title="Welcome back." lead="Log in to your Research Ustad account.">
      <LoginForm next={String(params.redirectPath ?? "")} changed={params.changed === "1"} />
    </AuthFrame>
  );
}
