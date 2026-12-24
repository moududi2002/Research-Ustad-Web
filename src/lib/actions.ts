"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "./config";
import { dashboardPath, readToken, ROLE_COOKIE, TOKEN_COOKIE } from "./session";

export interface FormState {
  ok?: boolean;
  message?: string;
}

const offline = "The server could not be reached. Check your connection and try again.";
const text = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

async function send(path: string, method: string, body: unknown, authorization?: string) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(authorization && { Authorization: authorization }) },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const result = await response.json().catch(() => null);
  return { ok: response.ok && result?.success !== false, status: response.status, data: result?.data };
}

export async function login(_state: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email");
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { message: "Enter your email address and password." };

  let token = "";
  try {
    const result = await send("/auth/login", "POST", { email, password });
    if (!result.ok || !result.data?.accessToken) {
      // One message for both cases, so the form does not reveal which emails have accounts.
      return {
        message:
          result.status >= 500 ? "Signing in is not available right now. Please try again shortly." : "The email address or password is not correct.",
      };
    }
    token = result.data.accessToken;
  } catch {
    return { message: offline };
  }

  const session = readToken(token);
  if (!session) return { message: "The server sent an invalid session. Please try again." };

  const jar = await cookies();
  const options = {
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(session.expires * 1000),
  };
  jar.set(TOKEN_COOKIE, token, { ...options, httpOnly: true });
  jar.set(ROLE_COOKIE, session.role, options);

  // Only paths inside this site are followed after signing in.
  const next = text(form, "next");
  redirect(/^\/(?![\/\\])/.test(next) ? next : dashboardPath(session.role));
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(TOKEN_COOKIE)?.value;
  jar.delete(TOKEN_COOKIE);
  jar.delete(ROLE_COOKIE);
  if (token) {
    try {
      await send("/auth/logout", "POST", undefined, `Bearer ${token}`);
    } catch {
      // Signed out here even if the backend did not hear about it.
    }
  }
  redirect("/");
}

export async function forgotPassword(_state: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email");
  if (!email) return { message: "Enter your email address." };
  try {
    const result = await send("/auth/forget-password", "POST", { email });
    if (result.status >= 500) return { message: "The email could not be sent. Please try again shortly." };
    return {
      ok: true,
      message: `If ${email} has an account, a reset link is on its way. The link works for 10 minutes.`,
    };
  } catch {
    return { message: offline };
  }
}

export async function resetPassword(_state: FormState, form: FormData): Promise<FormState> {
  const email = text(form, "email");
  const token = text(form, "token");
  const newPassword = String(form.get("newPassword") ?? "");
  if (!email || !token) return { message: "This reset link is incomplete. Request a new one." };
  if (newPassword.length < 8) return { message: "Use at least 8 characters for the new password." };
  if (newPassword !== String(form.get("confirmPassword") ?? "")) return { message: "The two passwords do not match." };
  try {
    const result = await send("/auth/reset-password", "POST", { email, newPassword }, token);
    return result.ok
      ? { ok: true, message: "Your password has been changed. You can log in with it now." }
      : { message: "This reset link has expired or was already used. Request a new one." };
  } catch {
    return { message: offline };
  }
}

export async function changePassword(_state: FormState, form: FormData): Promise<FormState> {
  const oldPassword = String(form.get("oldPassword") ?? "");
  const newPassword = String(form.get("newPassword") ?? "");
  if (!oldPassword) return { message: "Enter your current password." };
  if (newPassword.length < 8) return { message: "Use at least 8 characters for the new password." };
  if (newPassword !== String(form.get("confirmPassword") ?? "")) return { message: "The two passwords do not match." };

  const jar = await cookies();
  const token = jar.get(TOKEN_COOKIE)?.value;
  if (!readToken(token)) return { message: "Your session has ended. Log in again." };
  let changed = false;
  try {
    changed = (await send("/auth/change-password", "POST", { oldPassword, newPassword }, `Bearer ${token}`)).ok;
  } catch {
    return { message: offline };
  }
  if (!changed) return { message: "The current password is not correct." };
  // The backend ends every session from before a password change, this one included.
  jar.delete(TOKEN_COOKIE);
  jar.delete(ROLE_COOKIE);
  redirect("/login?changed=1");
}

const values = (input: Record<string, unknown>, keys: string[]) =>
  Object.fromEntries(keys.map((key) => [key, String(input[key] ?? "").trim().slice(0, 5000)]));

/*
 * The two public forms are passed on by this server rather than sent to the backend by the
 * browser, so they work on every address the site runs at without a change to the backend.
 */
export async function sendMessage(input: Record<string, string>): Promise<FormState> {
  // Hidden from people; only automated senders fill it in
  if (input.website) return { ok: true, message: "Message sent." };
  const body = values(input, ["name", "email", "subject", "message"]);
  if (Object.values(body).some((value) => !value)) return { message: "Fill in every field, then send again." };
  try {
    if ((await send("/contact", "POST", body)).ok) return { ok: true, message: "Message sent. We'll reply to your email address." };
  } catch {
    // Answered below
  }
  return { message: "The message was not sent. Try again, or write to info@researchustad.org." };
}

export async function sendInquiry(input: Record<string, string>): Promise<FormState> {
  if (input.website) return { ok: true, message: "Inquiry sent." };
  const body = values(input, ["name", "email", "university", "department", "academicLevel", "service", "details", "contactNumber", "website"]);
  try {
    const result = await send("/contact/service-inquiry", "POST", body);
    if (result.ok) return { ok: true, message: "Inquiry sent. Our team will contact you by email." };
    if (result.status === 429) {
      return { message: "We are receiving many inquiries right now. Try again later, or write to info@researchustad.org." };
    }
  } catch {
    // Answered below
  }
  return { message: "The inquiry was not sent. Try again, or write to info@researchustad.org." };
}
