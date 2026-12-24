import { actionClass } from "@/components/admin/ui";
import Link from "next/link";

export default function MemberNotFound() {
  return (
    <div className="border border-ru-line bg-white p-7 sm:p-10">
      <h1 className="ru-h3 text-ru-navy">This member does not exist.</h1>
      <p className="mt-2 text-ru-muted">The profile may have been deleted.</p>
      <Link href="/admin/dashboard/members" className={actionClass("navy", "mt-6")}>
        All team members
      </Link>
    </div>
  );
}
