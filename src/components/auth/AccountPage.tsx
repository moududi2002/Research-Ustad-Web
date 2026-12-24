import Thumb from "@/components/admin/Thumb";
import { LoadError, PageTitle, Panel } from "@/components/admin/ui";
import ViewLink from "@/components/admin/ViewLink";
import { ChangePasswordForm } from "@/components/auth/AuthForms";
import { FactList } from "@/components/ui/primitives";
import { session } from "@/lib/admin/api";
import { getMe } from "@/lib/admin/data";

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
          {!me && <div className="mt-5"><LoadError title="Your details could not be loaded." message="Reload the page to try again." /></div>}
          {role !== "superAdmin" && (
            <div className="mt-6">
              <ViewLink href={`/team-members/${id}`}>View public profile</ViewLink>
            </div>
          )}
        </Panel>
        <Panel title="Change password" text="You are signed out everywhere afterwards, and log in with the new password.">
          <ChangePasswordForm email={email} />
        </Panel>
      </div>
    </>
  );
}
