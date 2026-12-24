import { ChangePasswordForm } from "@/components/auth/AuthForms";
import { buttonClass, FactList, PageHeader, Wrap } from "@/components/ui/primitives";
import { logout } from "@/lib/actions";
import { API_URL } from "@/lib/config";
import { memberPath } from "@/lib/data";
import { clean } from "@/lib/format";
import { readToken, TOKEN_COOKIE } from "@/lib/session";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

const roleName = { user: "Member", admin: "Admin", superAdmin: "Super admin" };

/** Account area for every role: who is signed in, the public profile, and the password. */
export default async function AccountPage() {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  const session = readToken(token);
  if (!session) redirect("/login");

  const profile = await fetch(`${API_URL}/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  })
    .then(async (response) => (response.ok ? (await response.json())?.data : null))
    .catch(() => null);

  return (
    <>
      <PageHeader film="people" crumbs={[{ name: "Account" }]} title={clean(profile?.fullName) || "Your account"} />
      <Wrap className="grid gap-x-16 gap-y-14 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-6">
          <h2 className="ru-h3 mb-5 text-ru-navy">Signed in as</h2>
          <FactList
            items={[
              { label: "Email", value: session.email },
              { label: "Access", value: roleName[session.role] },
              { label: "Role", value: clean(profile?.designation) },
              { label: "Institution", value: clean(profile?.current?.institution) },
            ]}
          />
          {!profile && (
            <p className="mt-5 text-ru-muted">Your profile details could not be loaded. Reload the page to try again.</p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={await memberPath(session.id)} className={buttonClass("outline")}>
              View public profile
            </Link>
            <form action={logout}>
              <button type="submit" className={buttonClass("outline", "w-full cursor-pointer")}>
                Log out
              </button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="ru-h3 mb-5 text-ru-navy">Change password</h2>
          <ChangePasswordForm email={session.email} />
        </div>
      </Wrap>
    </>
  );
}
