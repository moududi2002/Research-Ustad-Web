"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { saveCourse } from "@/lib/admin/actions";
import type { Candidate, Category, CourseInput } from "@/lib/admin/types";
import { cn } from "@/lib/cn";
import { formatDate, formatFee, plural } from "@/lib/format";
import type { Programme } from "@/lib/types";
import { useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import AddedNote from "../AddedNote";
import { AreaField, Choice, SelectField, TagField, TextField } from "../fields";
import More from "../More";
import PeoplePicker from "../PeoplePicker";
import PhotoField from "../PhotoField";
import { useToast } from "../Toaster";
import { actionClass, Panel } from "../ui";

const empty: CourseInput = {
  title: "",
  category: "",
  description: "",
  imageUrl: "",
  workshopKey: "",
  isFree: false,
  fee: "",
  startDate: "",
  deadline: "",
  enrolment: "dates",
  completed: false,
  enrollLink: "",
  students: "",
  capacity: "",
  duration: "",
  language: "",
  level: "",
  location: "Online",
  offlineLocation: "",
  certificate: false,
  lifetimeAccess: false,
  outcomes: [],
  requirements: [],
  teachers: [],
  place: "first",
};

interface Lists {
  programmes: Programme[];
  /** Programmes that another course on this website already shows. */
  used: string[];
  categories: Category[];
  candidates: Candidate[];
}

/** Adds courses one after another: after each one the form is empty again and the page stays. */
export function NewCourse(lists: Lists) {
  const [round, setRound] = useState(0);
  const [added, setAdded] = useState<{ id: string; name: string }[]>([]);
  const top = useRef<HTMLDivElement>(null);
  return (
    <div ref={top} className="scroll-mt-24">
      <AddedNote added={added} one="course" href="/admin/dashboard/courses" />
      <CourseForm
        key={round}
        {...lists}
        onAdded={(course) => {
          setAdded((list) => [course, ...list]);
          setRound((count) => count + 1);
          top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
        }}
      />
    </div>
  );
}

export function CourseForm({
  id,
  initial = empty,
  programmes,
  used,
  categories,
  candidates,
  onAdded,
}: Lists & { id?: string; initial?: CourseInput; onAdded?: (course: { id: string; name: string }) => void }) {
  const [input, setInput] = useState(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const toast = useToast();
  const message = useRef<HTMLDivElement>(null);
  const set = (part: Partial<CourseInput>) => setInput((old) => ({ ...old, ...part }));
  const waiting = (state: boolean) => setBusy((count) => count + (state ? 1 : -1));

  useEffect(() => {
    if (error) message.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [error]);

  const programme = programmes.find((item) => item.key === input.workshopKey);
  const site = programme?.settings;
  const categoryFor = (kind: string) => categories.find((item) => item.name.toLowerCase().startsWith(kind))?.id ?? "";

  const choose = (key: string) => {
    const next = programmes.find((item) => item.key === key);
    const previous = programme && titleOf(programme);
    set({
      workshopKey: key,
      ...(next && {
        // Only what was not typed by hand is filled in
        ...((!input.title || input.title === previous) && { title: titleOf(next) }),
        ...(!input.category && { category: categoryFor(next.kind) }),
        enrollLink: next.url,
      }),
      ...(!next && programme && input.enrollLink === programme.url && { enrollLink: "" }),
    });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pending || busy) return;
    setError("");
    start(async () => {
      try {
        const result = await saveCourse(id ?? null, input);
        if (!result.ok) return setError(result.message);
        toast(result);
        if (!id) onAdded?.({ id: String(result.data ?? ""), name: input.title.trim() });
      } catch {
        setError("The server could not be reached. Nothing was lost: check your connection and try again.");
      }
    });
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {programmes.length > 0 && (
        <Panel title="From the workshop site" text="Choose the programme, and its fee, dates, students and enrolment come from there by themselves.">
          <ul className="grid gap-2.5 md:grid-cols-2">
            <Option chosen={!input.workshopKey} onChoose={() => choose("")} title="Not on the workshop site">
              I fill in the fee and dates myself
            </Option>
            {programmes.map((item) => (
              <Option key={item.key} chosen={item.key === input.workshopKey} onChoose={() => choose(item.key)} title={item.title} tag={item.batch}>
                {[
                  item.settings && (item.settings.isOpen ? "Open" : "Closed"),
                  item.settings && formatFee(item.settings.fee),
                  plural(item.registered, "student"),
                  used.includes(item.key) && "already on this website",
                ]
                  .filter(Boolean)
                  .join(", ")}
              </Option>
            ))}
          </ul>
          {programme && (
            <div className="ru-pop mt-5 border-l-[3px] border-ru-gold bg-ru-gold-wash p-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                {(site
                  ? [
                      ["Fee", site.regularFee > site.fee ? `${formatFee(site.fee)} (usually ${formatFee(site.regularFee)})` : formatFee(site.fee)],
                      ["Enrol by", formatDate(site.closesAt, "short")],
                      ["Starts", formatDate(site.startsAt, "short")],
                      ["Students", String(programme.registered)],
                    ]
                  : [["Students", String(programme.registered)]]
                ).map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[0.875rem] text-ru-muted">{label}</dt>
                    <dd className="font-semibold leading-snug text-ru-navy">{value || "Not set"}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[0.9375rem] leading-snug text-ru-muted">
                {site
                  ? "Read from the workshop site. Change them there, and this website follows within a minute."
                  : "The workshop site keeps no fee or dates for this one, so fill those in below."}
              </p>
            </div>
          )}
        </Panel>
      )}

      <Panel title="Course" text={id ? undefined : "Only the title is required."}>
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-[17rem_minmax(0,1fr)]">
          <PhotoField label="Poster" shape="poster" value={input.imageUrl} onChange={(imageUrl) => set({ imageUrl })} onBusy={waiting} />
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <TextField label="Title" required maxLength={200} className="sm:col-span-2" value={input.title} onChange={(event) => set({ title: event.target.value })} />
            <SelectField
              label="Category"
              value={input.category}
              onChange={(event) => set({ category: event.target.value })}
              options={[{ value: "", name: "None" }, ...categories.map((item) => ({ value: item.id, name: item.name.replace(/^./, (letter) => letter.toUpperCase()) }))]}
            />
            {!id && (
              <Choice
                label="Place in the list"
                value={input.place ?? "first"}
                onChange={(place) => set({ place })}
                options={[
                  { value: "first", name: "First" },
                  { value: "last", name: "Last" },
                ]}
              />
            )}
          </div>
          <AreaField label="Description" className="md:col-span-2" value={input.description} onChange={(event) => set({ description: event.target.value })} hint="The first paragraph stands beside the title" />
        </div>
      </Panel>

      {!site && (
        <Panel title="Fee and dates">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Choice
              label="Fee"
              value={input.isFree ? "free" : "paid"}
              onChange={(value) => set({ isFree: value === "free" })}
              options={[
                { value: "paid", name: "Paid" },
                { value: "free", name: "Free" },
              ]}
            />
            {!input.isFree && <TextField label="Amount in BDT" type="number" min={0} inputMode="numeric" value={input.fee} onChange={(event) => set({ fee: event.target.value })} />}
            <TextField label="Starts" type="date" value={input.startDate} onChange={(event) => set({ startDate: event.target.value })} />
            <TextField label="Last day to enrol" type="date" value={input.deadline} onChange={(event) => set({ deadline: event.target.value })} />
            {!programme && (
              <TextField label="Students so far" type="number" min={0} inputMode="numeric" value={input.students} onChange={(event) => set({ students: event.target.value })} />
            )}
            <SelectField
              label="Enrolment"
              value={input.completed ? "completed" : input.enrolment}
              onChange={(event) =>
                set(event.target.value === "completed" ? { completed: true } : { completed: false, enrolment: event.target.value as CourseInput["enrolment"] })
              }
              options={[
                { value: "dates", name: "Follows the dates" },
                { value: "open", name: "Open" },
                { value: "closed", name: "Closed" },
                { value: "completed", name: "Course is completed" },
              ]}
            />
          </div>
          <TextField
            label="Enrolment link"
            inputMode="url"
            autoComplete="off"
            placeholder="https://"
            className="mt-5"
            value={input.enrollLink}
            onChange={(event) => set({ enrollLink: event.target.value })}
          />
        </Panel>
      )}

      <Panel title="Teachers">
        <PeoplePicker one="teacher" aboutLabel="Title on the course page" candidates={candidates} value={input.teachers} onChange={(teachers) => set({ teachers })} onBusy={waiting} />
      </Panel>

      <More title="More about the course" open={!!id}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <TextField label="Length" placeholder="5 weeks" value={input.duration} onChange={(event) => set({ duration: event.target.value })} />
          <TextField label="Taught in" placeholder="Bangla" value={input.language} onChange={(event) => set({ language: event.target.value })} />
          <SelectField
            label="Level"
            value={input.level}
            onChange={(event) => set({ level: event.target.value })}
            options={[{ value: "", name: "Not shown" }, ...["Beginner", "Intermediate", "Advanced"].map((name) => ({ value: name, name }))]}
          />
          <TextField label="Seats" type="number" min={1} inputMode="numeric" value={input.capacity} onChange={(event) => set({ capacity: event.target.value })} hint="Shows how many are left" />
          <Choice
            label="Where"
            value={input.location}
            onChange={(location) => set({ location })}
            options={[
              { value: "Online", name: "Online" },
              { value: "Offline", name: "In a room" },
            ]}
          />
          <Choice
            label="Certificate"
            value={input.certificate ? "yes" : "no"}
            onChange={(value) => set({ certificate: value === "yes" })}
            options={[
              { value: "yes", name: "Yes" },
              { value: "no", name: "No" },
            ]}
          />
          <Choice
            label="Lifetime access to materials"
            value={input.lifetimeAccess ? "yes" : "no"}
            onChange={(value) => set({ lifetimeAccess: value === "yes" })}
            options={[
              { value: "yes", name: "Yes" },
              { value: "no", name: "No" },
            ]}
          />
          {input.location === "Offline" && (
            <TextField label="Address" className="sm:col-span-2 lg:col-span-3" value={input.offlineLocation} onChange={(event) => set({ offlineLocation: event.target.value })} />
          )}
          <TagField label="What people will learn" byLine className="sm:col-span-2 lg:col-span-3" value={input.outcomes} onChange={(outcomes) => set({ outcomes })} hint="Press Enter after each one, or paste a list" />
          <TagField label="Before they join" byLine className="sm:col-span-2 lg:col-span-3" value={input.requirements} onChange={(requirements) => set({ requirements })} hint="Press Enter after each one" />
        </div>
      </More>

      <div ref={message} className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending || busy > 0} className={actionClass("navy", "min-h-12 px-7")}>
          {busy > 0 ? "Waiting for the photo…" : pending ? "Saving…" : id ? "Save changes" : "Add course"}
        </button>
        <FormMessage message={error} />
      </div>
    </form>
  );
}

/** Two batches of one course need two titles. */
const titleOf = (item: Programme) => (/^batch/i.test(item.batch) ? `${item.title} (${item.batch})` : item.title);

function Option({ chosen, onChoose, title, tag, children }: { chosen: boolean; onChoose: () => void; title: string; tag?: string; children: ReactNode }) {
  return (
    <li>
      <label
        className={cn(
          "flex h-full cursor-pointer items-start gap-3.5 border p-4 leading-snug transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ru-gold-ink",
          chosen ? "border-ru-navy bg-[#f0f6fd] shadow-[inset_0_0_0_1px_#0b2f63]" : "border-ru-line hover:border-[#7f8fa9]"
        )}
      >
        <input type="radio" name="programme" checked={chosen} onChange={onChoose} className="mt-1 size-4 shrink-0 accent-ru-navy" />
        <span className="min-w-0">
          <span className="font-semibold text-ru-navy">{title}</span>
          {tag && <span className="ml-2 whitespace-nowrap bg-ru-gold-wash px-1.5 py-0.5 text-[0.8125rem] font-semibold text-ru-gold-ink">{tag}</span>}
          <span className="mt-1 block text-[0.9375rem] text-ru-muted">{children}</span>
        </span>
      </label>
    </li>
  );
}
