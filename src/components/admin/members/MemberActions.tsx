"use client";

import { changeMemberRole, countOwnedPapers, deleteMember } from "@/lib/admin/actions";
import { plural } from "@/lib/format";
import { useEffect, useState, useTransition } from "react";
import ConfirmDialog from "../ConfirmDialog";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

/** Access and deletion, kept apart from the profile form. */
export default function MemberActions({ id, name, role, own }: { id: string; name: string; role: string; own: boolean }) {
  const toast = useToast();
  const [asking, setAsking] = useState<"role" | "delete" | null>(null);
  const [papers, setPapers] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const admin = role === "admin";

  useEffect(() => {
    if (asking === "delete") countOwnedPapers(id).then(setPapers);
  }, [asking, id]);

  const ask = (what: typeof asking) => {
    setError("");
    setAsking(what);
  };
  const run = () =>
    start(async () => {
      try {
        const result = asking === "role" ? await changeMemberRole(id, name, role) : await deleteMember(id, name);
        if (!result.ok) return setError(result.message);
        toast(result);
        setAsking(null);
      } catch (problem) {
        // After deleting, the server leads back to the list of members
        const leaving = String((problem as { digest?: string })?.digest ?? "").startsWith("NEXT_REDIRECT");
        if (!leaving) return setError("The server could not be reached. Check your connection and try again.");
        toast({ ok: true, message: `${name} was deleted.` });
        throw problem;
      }
    });

  if (own) return <Panel title="Access">This is your own account, so you cannot change its access or delete it here.</Panel>;

  return (
    <Panel title="Access">
      <div className="space-y-4">
        <Row
          text={admin ? "Admin: can change everything in this dashboard." : "Member: has a profile, but cannot open the admin dashboard."}
          action={admin ? "Make member" : "Make admin"}
          onClick={() => ask("role")}
        />
        <Row text="Deletes the profile and everything this person added." action="Delete member" onClick={() => ask("delete")} />
      </div>

      {asking === "role" && (
        <ConfirmDialog
          title={admin ? `Take admin access from ${name}?` : `Make ${name} an admin?`}
          action={admin ? "Make member" : "Make admin"}
          busyLabel="Saving…"
          danger={false}
          pending={pending}
          error={error}
          onConfirm={run}
          onClose={() => setAsking(null)}
        >
          <p>
            {admin
              ? "They keep their profile, but can no longer open this dashboard."
              : "They will be able to add, change and delete everything here, members included."}{" "}
            They have to log in again.
          </p>
        </ConfirmDialog>
      )}
      {asking === "delete" && (
        <ConfirmDialog
          title={`Delete ${name}?`}
          action="Delete member"
          busyLabel="Deleting…"
          word="delete"
          pending={pending}
          error={error}
          onConfirm={run}
          onClose={() => setAsking(null)}
        >
          <p>The profile is removed from the website, together with every blog post and paper that was added from this account.</p>
          {!!papers && (
            <p className="border-l-[3px] border-[#a8322a] pl-3.5 font-semibold text-[#8f2a23]">
              {plural(papers, "paper")} will be deleted too, also for the other authors.
            </p>
          )}
          <p>This cannot be undone.</p>
        </ConfirmDialog>
      )}
    </Panel>
  );
}

const Row = ({ text, action, onClick }: { text: string; action: string; onClick: () => void }) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
    <p>{text}</p>
    <button type="button" onClick={onClick} className={actionClass("line", "shrink-0 sm:min-w-40")}>
      {action}
    </button>
  </div>
);
