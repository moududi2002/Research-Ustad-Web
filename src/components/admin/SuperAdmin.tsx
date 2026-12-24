"use client";

import { handOver } from "@/lib/admin/actions";
import type { AdminMember } from "@/lib/admin/types";
import Link from "next/link";
import { useState, useTransition } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { SelectField } from "./fields";
import { isLeaving } from "./leaving";
import Thumb from "./Thumb";
import { actionClass, PageTitle, Panel } from "./ui";

/** Who may do what, and the one role that can only be given away by the person who has it. */
export default function SuperAdmin({ name, members }: { name: string; members: AdminMember[] }) {
  const [chosen, setChosen] = useState("");
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const admins = members.filter((member) => member.role === "admin");
  const next = members.find((member) => member.id === chosen);

  return (
    <>
      <PageTitle title="Super admin" text="There is one super admin. That account cannot be deleted or changed by the others." />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-2">
        <Panel title="Admins" text="They can change everything in this dashboard. Open a member to give or take this access.">
          {admins.length === 0 ? (
            <p className="text-ru-muted">Nobody but you is an admin.</p>
          ) : (
            <ul className="border-t border-ru-line">
              {admins.map((member) => (
                <li key={member.id} className="border-b border-ru-line">
                  <Link href={`/admin/dashboard/members/${member.id}`} className="group flex items-center gap-3.5 py-2.5">
                    <Thumb src={member.photo} name={member.name} className="size-10" />
                    <span className="min-w-0 leading-snug">
                      <span className="block truncate font-semibold text-ru-navy">
                        <span className="ru-hoverline">{member.name}</span>
                      </span>
                      <span className="block truncate text-[0.875rem] text-ru-muted">{member.email}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Hand over the role" text={`${name || "You"} would become an admin. Only the new super admin could give the role back.`}>
          <SelectField
            label="New super admin"
            value={chosen}
            onChange={(event) => setChosen(event.target.value)}
            options={[
              { value: "", name: "Choose a person" },
              ...[...members].sort((a, b) => a.name.localeCompare(b.name)).map((member) => ({ value: member.id, name: `${member.name} (${member.email})` })),
            ]}
            hint="The super admin is not listed on the People page"
          />
          <button
            type="button"
            disabled={!next}
            onClick={() => {
              setError("");
              setAsking(true);
            }}
            className={actionClass("line", "mt-5")}
          >
            Hand over
          </button>
        </Panel>
      </div>
      {asking && next && (
        <ConfirmDialog
          title={`Make ${next.name} the super admin?`}
          action="Hand over"
          busyLabel="Handing over…"
          word="hand over"
          pending={pending}
          error={error}
          onClose={() => setAsking(false)}
          onConfirm={() =>
            start(async () => {
              try {
                const result = await handOver(next.id);
                if (!result.ok) setError(result.message);
              } catch (problem) {
                if (isLeaving(problem)) throw problem;
                setError("The server could not be reached. Check your connection and try again.");
              }
            })
          }
        >
          <p>You become an admin and cannot take the role back yourself. Both of you have to log in again.</p>
        </ConfirmDialog>
      )}
    </>
  );
}
