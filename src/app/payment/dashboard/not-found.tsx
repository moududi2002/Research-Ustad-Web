import { actionClass } from "@/components/admin/ui";
import Link from "next/link";

export default function DashboardNotFound() {
  return (
    <div className="border border-ru-line bg-white p-7 sm:p-10">
      <h1 className="ru-h3 text-ru-navy">This entry does not exist.</h1>
      <p className="mt-2 text-ru-muted">It may have been deleted.</p>
      <Link href="/payment/dashboard" className={actionClass("navy", "mt-6")}>
        Back to the overview
      </Link>
    </div>
  );
}
