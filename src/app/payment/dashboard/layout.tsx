import Shell from "@/components/admin/Shell";
import { getPaymentAdmin } from "@/lib/payment/data";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Payments", template: "%s | Research Ustad payments" },
  robots: { index: false, follow: false },
};

export default async function PaymentLayout({ children }: { children: ReactNode }) {
  const { data } = await getPaymentAdmin();
  return (
    <Shell user={{ name: data?.email || "Payments", role: "payment" }}>
      {data && !data.live && (
        <p className="mb-6 border-l-[3px] border-ru-gold bg-ru-gold-wash px-5 py-3.5 text-[0.9375rem] text-ru-navy">
          <strong>Test mode.</strong> Links go to the PayStation sandbox, and no real money is paid.
        </p>
      )}
      {children}
    </Shell>
  );
}
