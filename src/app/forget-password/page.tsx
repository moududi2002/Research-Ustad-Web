import AuthFrame from "@/components/auth/AuthFrame";
import { ForgotForm } from "@/components/auth/AuthForms";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function ForgetPasswordPage() {
  return (
    <AuthFrame film="key" title="Forgot your password?" lead="Enter your email address and we will send you a link to set a new one.">
      <ForgotForm />
    </AuthFrame>
  );
}
