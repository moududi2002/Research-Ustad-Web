import Thumb from "@/components/admin/Thumb";
import { actionClass, LoadError, PageTitle, Panel } from "@/components/admin/ui";
import { ChangePasswordForm } from "@/components/auth/AuthForms";
import { FactList } from "@/components/ui/primitives";
import { session } from "@/lib/admin/api";
import { getMe } from "@/lib/admin/data";
import { ExternalLink } from "lucide-react";

const roleName = { user: "Member", admin: "Admin", superAdmin: "Super admin" };

/** Account of whoever is signed in: their details, the public profile, and the password. */
export default async function AccountPage() {
  const { id, email, role } = await session();
  const me = await getMe();
  return (
    <>
      <PageTitle title="Your account" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Panel title="Signed in as">
          <div className="flex items-start gap-5">
            <Thumb src={me?.photo} name={me?.name || email} className="h-25 w-20" />
            <FactList
              className="min-w-0 flex-1 [&_dt]:text-[0.9375rem]"
              items={[
                { label: "Name", value: me?.name },
                { label: "Email", value: email },
                { label: "Access", value: roleName[role] },
                { label: "Designation", value: me?.designation },
                { label: "Institution", value: me?.institution },
              ]}
            />
          </div>
          {!me && <div className="mt-5"><LoadError message="Your profile details did not arrive. Reload the page to try again." /></div>}
          {role !== "superAdmin" && (
            <a href={`/team-members/${id}`} target="_blank" className={actionClass("line", "mt-6")}>
              <ExternalLink aria-hidden className="size-4.5" />
              View public profile
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </Panel>
        <Panel title="Change password" text="You are signed out everywhere afterwards, and log in with the new password.">
          <ChangePasswordForm email={email} />
        </Panel>
      </div>
    </>
  );
}
