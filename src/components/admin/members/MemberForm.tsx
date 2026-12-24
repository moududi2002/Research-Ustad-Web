"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { createMember, updateMember } from "@/lib/admin/actions";
import type { MemberInput } from "@/lib/admin/types";
import { roles } from "@/lib/people";
import { ChevronDown, Copy, Plus, RefreshCw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { AreaField, Choice, SelectField, TagField, TextField } from "../fields";
import PhotoField from "../PhotoField";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

const empty: MemberInput = {
  fullName: "",
  designation: "",
  image: "",
  contactNo: "",
  shortBio: "",
  aboutYourSelf: "",
  citations: 0,
  current: { inst_designation: "", department: "", institution: "" },
  CurrentInstitutionAcademic: { degree: "", department: "", institution: "", status: "Ongoing" },
  expertise: [],
  awards: [],
  conferences: [],
  socialLinks: {},
};

const links = [
  { key: "google_scholar", label: "Google Scholar" },
  { key: "orcid", label: "ORCID" },
  { key: "researchgate", label: "ResearchGate" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "portfolio", label: "Personal website" },
];

/** Easy to read out: no 0/O, 1/l/I. */
const newPassword = () => {
  const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return [...crypto.getRandomValues(new Uint32Array(12))].map((value) => letters[value % letters.length]).join("");
};

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
const WORD_LIMIT = 300;

/** Adds members one after another: after each one the form is empty again and the page stays. */
export function NewMember({ designations }: { designations: string[] }) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<{ id: string; name: string }[]>([]);
  const top = useRef<HTMLDivElement>(null);
  return (
    <div ref={top} className="scroll-mt-24">
      {added.length > 0 && (
        <div className="ru-pop mb-6 border-l-[3px] border-ru-gold bg-white px-5 py-4">
          <p className="font-semibold text-ru-navy">
            Added now: {added.length}. The form is ready for the next member.
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            {added.map((member) => (
              <li key={member.id}>
                <Link href={`/admin/dashboard/members/${member.id}`} className="ru-link text-ru-gold-ink">
                  {member.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <MemberForm
        key={round}
        focus={round > 0}
        designations={designations}
        onAdded={(member) => {
          setAdded((list) => [member, ...list]);
          setRound((count) => count + 1);
          top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
        }}
      />
    </div>
  );
}

export function MemberForm({
  id,
  initial = empty,
  designations,
  focus = false,
  onAdded,
}: {
  /** Set when an existing member is edited. */
  id?: string;
  initial?: MemberInput;
  designations: string[];
  focus?: boolean;
  onAdded?: (member: { id: string; name: string }) => void;
}) {
  const [input, setInput] = useState(initial);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [place, setPlace] = useState("last");
  const [other, setOther] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const name = useRef<HTMLDivElement>(null);

  // Made in the browser only, so the server's page and the browser's agree
  useEffect(() => {
    if (!id) setPassword(newPassword());
  }, [id]);
  useEffect(() => {
    if (focus) name.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [focus]);

  const set = <K extends keyof MemberInput>(key: K, value: MemberInput[K]) => setInput((old) => ({ ...old, [key]: value }));
  const options = [...new Set([...roles.map((item) => item.key), ...designations, ...(other ? [] : [input.designation])])].filter(Boolean);
  const count = words(input.aboutYourSelf);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || photoBusy) return;
    if (count > WORD_LIMIT) return setError(`The biography has ${count} words. The limit is ${WORD_LIMIT}.`);
    const phone = input.contactNo.trim();
    if (phone && phone.length < 10) return setError("The phone number needs at least 10 digits, or leave it empty.");
    setError("");
    start(async () => {
      try {
        const result = id ? await updateMember(id, input) : await createMember({ ...input, email, password, role, place });
        if (!result.ok) return setError(result.message);
        toast(result);
        if (!id) onAdded?.({ id: String(result.data ?? ""), name: input.fullName.trim() });
      } catch {
        setError("The server could not be reached. Nothing was lost: check your connection and try again.");
      }
    });
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <Panel title="Profile" text={id ? undefined : "Name, designation, email and password are enough. Everything else can be added now or later."}>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="max-md:max-w-[13rem]">
            <PhotoField label="Photo" value={input.image} onChange={(address) => set("image", address)} onBusy={setPhotoBusy} />
          </div>
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <div ref={name} className="sm:col-span-2">
              <TextField label="Full name" required maxLength={120} autoComplete="off" value={input.fullName} onChange={(event) => set("fullName", event.target.value)} />
            </div>
            {other ? (
              <TextField
                label="Designation"
                required
                autoFocus
                maxLength={80}
                value={input.designation}
                onChange={(event) => set("designation", event.target.value)}
                hint={
                  <button type="button" onClick={() => (setOther(false), set("designation", ""))} className="cursor-pointer underline underline-offset-2">
                    Choose from the list
                  </button>
                }
              />
            ) : (
              <SelectField
                label="Designation"
                required
                value={input.designation}
                onChange={(event) => (event.target.value === "+" ? (setOther(true), set("designation", "")) : set("designation", event.target.value))}
                options={[{ value: "", name: "Choose" }, ...options.map((value) => ({ value, name: value })), { value: "+", name: "Another designation…" }]}
                hint="Decides the group on the People page"
              />
            )}
            <TextField
              label="Title under the name"
              maxLength={120}
              value={input.shortBio}
              onChange={(event) => set("shortBio", event.target.value)}
              hint="For example: Social Media Manager"
            />
            {!id && (
              <>
                <TextField label="Email" type="email" required autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} />
                <TextField
                  label="Password"
                  required
                  minLength={5}
                  maxLength={20}
                  autoComplete="off"
                  spellCheck={false}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  hint="Emailed to the member with the login link"
                  end={
                    <>
                      <IconButton label="Make another password" onClick={() => setPassword(newPassword())}>
                        <RefreshCw aria-hidden className="size-4.5" />
                      </IconButton>
                      <IconButton
                        label="Copy password"
                        onClick={() =>
                          navigator.clipboard
                            .writeText(password)
                            .then(() => toast({ ok: true, message: "Password copied." }))
                            .catch(() => toast({ ok: false, message: "The password could not be copied. Select it and copy it by hand." }))
                        }
                      >
                        <Copy aria-hidden className="size-4.5" />
                      </IconButton>
                    </>
                  }
                />
                <Choice
                  label="Access"
                  value={role}
                  onChange={setRole}
                  options={[
                    { value: "user", name: "Member" },
                    { value: "admin", name: "Admin" },
                  ]}
                  hint={role === "admin" ? "An admin can change everything in this dashboard" : undefined}
                />
                <Choice
                  label="Place on the People page"
                  value={place}
                  onChange={setPlace}
                  options={[
                    { value: "last", name: "Last" },
                    { value: "first", name: "First" },
                  ]}
                  hint="Inside the group of this designation"
                />
              </>
            )}
          </div>
        </div>
      </Panel>

      <More title="Work and study" open={!!id}>
        <div className="grid gap-5 sm:grid-cols-3">
          <TextField label="Position" value={input.current.inst_designation} onChange={(event) => set("current", { ...input.current, inst_designation: event.target.value })} placeholder="Lecturer" />
          <TextField label="Department" value={input.current.department} onChange={(event) => set("current", { ...input.current, department: event.target.value })} />
          <TextField label="Institution" value={input.current.institution} onChange={(event) => set("current", { ...input.current, institution: event.target.value })} />
        </div>
        <Study value={input.CurrentInstitutionAcademic} onChange={(value) => set("CurrentInstitutionAcademic", value)} />
      </More>

      <More title="Biography and research" open={!!id}>
        <div className="space-y-5">
          <AreaField
            label="Biography"
            value={input.aboutYourSelf}
            onChange={(event) => set("aboutYourSelf", event.target.value)}
            hint={
              <span className={count > WORD_LIMIT ? "font-semibold text-[#8f2a23]" : undefined}>
                {count} of {WORD_LIMIT} words
              </span>
            }
          />
          <TagField label="Research interests" value={input.expertise} onChange={(value) => set("expertise", value)} placeholder="Machine learning, public health" hint="Press Enter after each one, or paste a list with commas" />
          <TagField label="Awards" value={input.awards} onChange={(value) => set("awards", value)} byLine hint="Press Enter after each one" />
          <Talks value={input.conferences} onChange={(value) => set("conferences", value)} />
          <TextField
            label="Citations"
            type="number"
            min={0}
            className="max-w-48"
            value={input.citations || ""}
            placeholder="0"
            onChange={(event) => set("citations", Number(event.target.value) || 0)}
          />
        </div>
      </More>

      <More title="Links and phone" open={!!id}>
        <div className="grid gap-5 sm:grid-cols-2">
          {links.map((link) => (
            <TextField
              key={link.key}
              label={link.label}
              inputMode="url"
              autoComplete="off"
              placeholder="https://"
              value={input.socialLinks[link.key] ?? ""}
              onChange={(event) => set("socialLinks", { ...input.socialLinks, [link.key]: event.target.value })}
            />
          ))}
          <TextField label="Phone" type="tel" autoComplete="off" value={input.contactNo} onChange={(event) => set("contactNo", event.target.value)} hint="Not shown on the website" />
        </div>
      </More>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending || photoBusy} className={actionClass("navy", "min-h-12 px-7")}>
          {photoBusy ? "Waiting for the photo…" : pending ? "Saving…" : id ? "Save changes" : "Add member"}
        </button>
        <FormMessage message={error} />
      </div>
    </form>
  );
}

const IconButton = ({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) => (
  <button type="button" title={label} aria-label={label} onClick={onClick} className={actionClass("line", "size-12 shrink-0 p-0")}>
    {children}
  </button>
);

/** Optional fields, folded away while adding so the short form stays short. */
function More({ title, open, children }: { title: string; open: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border border-ru-line bg-white">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-5 hover:bg-[#f7faff] sm:px-7 [&::-webkit-details-marker]:hidden">
        <span className="text-[1.125rem] font-bold text-ru-navy">{title}</span>
        <span className="text-[0.9375rem] text-ru-muted">Optional</span>
        <ChevronDown aria-hidden className="ml-auto size-5 text-ru-navy transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-7 pt-2 sm:px-7">{children}</div>
    </details>
  );
}

function Study({ value, onChange }: { value: MemberInput["CurrentInstitutionAcademic"]; onChange: (value: MemberInput["CurrentInstitutionAcademic"]) => void }) {
  return (
    <div className="mt-6 grid gap-5 border-t border-ru-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
      <TextField label="Degree" placeholder="PhD" value={value.degree} onChange={(event) => onChange({ ...value, degree: event.target.value })} />
      <TextField label="Subject" value={value.department} onChange={(event) => onChange({ ...value, department: event.target.value })} />
      <TextField label="University" value={value.institution} onChange={(event) => onChange({ ...value, institution: event.target.value })} />
      <SelectField
        label="Status"
        value={value.status}
        onChange={(event) => onChange({ ...value, status: event.target.value })}
        options={[
          { value: "Ongoing", name: "Ongoing" },
          { value: "Completed", name: "Completed" },
        ]}
      />
    </div>
  );
}

function Talks({ value, onChange }: { value: MemberInput["conferences"]; onChange: (value: MemberInput["conferences"]) => void }) {
  const change = (index: number, part: Partial<MemberInput["conferences"][number]>) =>
    onChange(value.map((item, place) => (place === index ? { ...item, ...part } : item)));
  return (
    <fieldset>
      <legend className="text-[0.9375rem] font-semibold text-ru-navy">Conferences attended</legend>
      {value.map((item, index) => (
        <div key={index} className="mt-2 grid gap-3 border border-ru-line bg-ru-mist p-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
          <TextField label="Conference" value={item.name} onChange={(event) => change(index, { name: event.target.value })} />
          <TextField label="Role" placeholder="Presenter" value={item.role} onChange={(event) => change(index, { role: event.target.value })} />
          <TextField label="Topic" value={item.topic} onChange={(event) => change(index, { topic: event.target.value })} />
          <button type="button" onClick={() => onChange(value.filter((_, place) => place !== index))} className={actionClass("quiet", "min-h-12")}>
            <Trash2 aria-hidden className="size-4.5" />
            <span className="sm:sr-only">Remove conference {index + 1}</span>
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, { name: "", role: "", topic: "" }])} className={actionClass("line", "mt-2")}>
        <Plus aria-hidden className="size-4.5" />
        Add a conference
      </button>
    </fieldset>
  );
}
