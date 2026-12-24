"use client";

import { FormMessage } from "@/components/ui/FormMessage";
import { buttonClass } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { changePassword, forgotPassword, login, resetPassword, type FormState } from "@/lib/actions";
import { paymentLogin } from "@/lib/payment/actions";
import { Check, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useActionState, useState, type InputHTMLAttributes, type ReactNode } from "react";

const label = "block text-[0.9375rem] font-semibold text-ru-navy";

function Field({ name, text, ...props }: { name: string; text: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className={label}>
        {text}
      </label>
      <input id={name} name={name} className="ru-field-box mt-2" required {...props} />
    </div>
  );
}

function PasswordField({
  name,
  text,
  autoComplete,
  onValue,
}: {
  name: string;
  text: string;
  autoComplete: string;
  onValue?: (value: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={name} className={label}>
        {text}
      </label>
      <div className="relative mt-2">
        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          onChange={onValue && ((event) => onValue(event.target.value))}
          required
          className="ru-field-box pr-14"
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center text-ru-muted hover:text-ru-navy"
        >
          {visible ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
          <span className="sr-only">{visible ? "Hide" : "Show"} password</span>
        </button>
      </div>
    </div>
  );
}

const Submit = ({ pending, idle, busy }: { pending: boolean; idle: string; busy: string }) => (
  <button type="submit" disabled={pending} className={buttonClass("navy", "w-full cursor-pointer")}>
    {pending ? busy : idle}
  </button>
);

/** A condition for the new password, ticked off while typing. */
const Rule = ({ met, children }: { met: boolean; children: ReactNode }) => (
  <li className={cn("flex items-center gap-3", met ? "text-ru-navy" : "text-ru-muted")}>
    <span
      aria-hidden
      className={cn(
        "grid size-5 place-items-center rounded-full border",
        met ? "border-ru-gold bg-ru-gold text-ru-navy-deep" : "border-ru-muted"
      )}
    >
      {met && <Check className="size-3.5" strokeWidth={3} />}
    </span>
    {children}
    <span className="sr-only">{met ? "(done)" : "(not yet)"}</span>
  </li>
);

const After = ({ children }: { children: ReactNode }) => <p className="mt-7 text-[0.9688rem] text-ru-muted">{children}</p>;
const initial: FormState = {};

export function LoginForm({ next, changed }: { next: string; changed: boolean }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <>
      {changed && !state.message && (
        <FormMessage ok message="Your password has been changed. Log in with the new one." className="mb-7" />
      )}
      <form action={action} className="space-y-6">
        <input type="hidden" name="next" value={next} />
        <Field name="email" text="Email address" type="email" autoComplete="username" />
        <PasswordField name="password" text="Password" autoComplete="current-password" />
        <FormMessage message={state.message} />
        <Submit pending={pending} idle="Log in" busy="Logging in…" />
      </form>
      <After>
        <Link href="/forget-password" className="ru-link font-semibold text-ru-navy">
          Forgot your password?
        </Link>
      </After>
      <After>Accounts are created by the Research Ustad team for members and researchers.</After>
    </>
  );
}

/** The payment account is a separate one, set on the server. */
export function PaymentLoginForm({ ended }: { ended: boolean }) {
  const [state, action, pending] = useActionState(paymentLogin, initial);
  return (
    <>
      {ended && !state.message && <FormMessage message="You were signed out. Log in again to go on." className="mb-7" />}
      <form action={action} className="space-y-6">
        <Field name="email" text="Email address of the payment account" type="email" autoComplete="username" />
        <PasswordField name="password" text="Password" autoComplete="current-password" />
        <FormMessage message={state.message} />
        <Submit pending={pending} idle="Log in" busy="Logging in…" />
      </form>
      <After>This account is separate from your member account. You are signed out after two hours.</After>
    </>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState(forgotPassword, initial);
  return (
    <>
      <form action={action} className="space-y-6">
        <Field name="email" text="Email address" type="email" autoComplete="username" />
        <FormMessage ok={state.ok} message={state.message} />
        <Submit pending={pending} idle="Send reset link" busy="Sending…" />
      </form>
      <After>
        <Link href="/login" className="ru-link font-semibold text-ru-navy">
          Back to log in
        </Link>
      </After>
    </>
  );
}

export function ResetForm({ email, token }: { email: string; token: string }) {
  const [state, action, pending] = useActionState(resetPassword, initial);
  const [first, setFirst] = useState("");
  const [again, setAgain] = useState("");
  if (!email || !token || state.ok) {
    return (
      <>
        <FormMessage ok={state.ok} message={state.message ?? "This reset link is incomplete. Request a new one."} />
        <Link href={state.ok ? "/login" : "/forget-password"} className={buttonClass("navy", "mt-7 w-full")}>
          {state.ok ? "Log in" : "Request a new link"}
        </Link>
      </>
    );
  }
  return (
    <form
      action={action}
      // The browser empties the fields after each attempt
      onReset={() => {
        setFirst("");
        setAgain("");
      }}
      className="space-y-6"
    >
      <input type="hidden" name="token" value={token} />
      <Field name="email" text="Email address" type="email" value={email} readOnly autoComplete="username" />
      <PasswordField name="newPassword" text="New password" autoComplete="new-password" onValue={setFirst} />
      <PasswordField name="confirmPassword" text="New password again" autoComplete="new-password" onValue={setAgain} />
      <ul className="space-y-2 text-[0.9375rem]">
        <Rule met={first.length >= 8}>8 characters or more</Rule>
        <Rule met={first !== "" && first === again}>Both passwords are the same</Rule>
      </ul>
      <FormMessage message={state.message} />
      <Submit pending={pending} idle="Change password" busy="Changing…" />
    </form>
  );
}

export function ChangePasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form action={action} className="max-w-[27rem] space-y-6">
      <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
      <PasswordField name="oldPassword" text="Current password" autoComplete="current-password" />
      <PasswordField name="newPassword" text="New password (8 characters or more)" autoComplete="new-password" />
      <PasswordField name="confirmPassword" text="New password again" autoComplete="new-password" />
      <FormMessage message={state.message} />
      <Submit pending={pending} idle="Change password" busy="Changing…" />
    </form>
  );
}
