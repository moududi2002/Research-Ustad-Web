/** Requests of the dashboard: always fresh, and signed with the visitor's own session. */
import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_URL } from "../config";
import { readToken, TOKEN_COOKIE } from "../session";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

export async function session() {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  const current = readToken(token);
  if (!current || !token) redirect("/login");
  return { ...current, token };
}

const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** The backend's own words for a refused form, a plain sentence for everything else. */
function explain(status: number, body: any) {
  if (status === 404 && /^api not found/i.test(body?.message ?? "")) {
    return "The backend on the server does not have this function yet. Apply the backend update first.";
  }
  if (status >= 500) return "The backend could not do this. Try again; if it keeps happening, check the server log.";
  const details = (Array.isArray(body?.errorSources) ? body.errorSources : [])
    .map((source: any) => String(source?.message ?? "").trim())
    .filter(Boolean);
  const text = [...new Set<string>(details)].slice(0, 3).map(sentence).join(" ");
  return text || sentence(String(body?.message || "The backend did not accept this"));
}

export async function api(path: string, method = "GET", body?: unknown): Promise<any> {
  const { token } = await session();
  const form = body instanceof FormData;
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        ...(body !== undefined && !form && { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : form ? body : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new ApiError("The server could not be reached. Check the connection and try again.", 0);
  }
  const result = await response.json().catch(() => null);
  if (response.ok && result?.success !== false) return result?.data;
  // Password or role changed since signing in
  const refused = response.status === 401 || /\bjwt\b|invalid signature/i.test(result?.message ?? "");
  if (refused && method === "GET") redirect("/session-ended");
  if (refused) throw new ApiError("You are signed out, or this needs an admin. Sign in again and retry.", 401);
  throw new ApiError(explain(response.status, result), response.status);
}
