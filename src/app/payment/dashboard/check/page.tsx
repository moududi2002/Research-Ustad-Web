import { PageTitle } from "@/components/admin/ui";
import CheckForm from "@/components/payment/CheckForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Check a payment" };

export default function Page() {
  return (
    <>
      <PageTitle title="Check a payment" text="Asks PayStation directly. If the payment is in this dashboard, its status is updated at the same time." />
      <CheckForm />
    </>
  );
}
