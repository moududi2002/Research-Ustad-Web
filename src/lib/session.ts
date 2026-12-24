/** Names shared by the sign-in actions, the route guard and the header. */
export const TOKEN_COOKIE = "accessToken";
/** Readable by the page, so the header can show "Dashboard" without a request. It grants nothing. */
export const ROLE_COOKIE = "ru_role";

export type Role = "user" | "admin" | "superAdmin";
export interface Session {
  id: string;
  email: string;
  role: Role;
  expires: number;
}

/**
 * Reads a token without verifying it. That is enough to choose what to show;
 * the backend verifies the signature on every request that returns data.
 */
export function readToken(token: string | undefined): Session | null {
  if (!token) return null;
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const data = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(part), (c) => c.charCodeAt(0))));
    if (!data.exp || data.exp * 1000 <= Date.now()) return null;
    if (!["user", "admin", "superAdmin"].includes(data.role)) return null;
    return { id: String(data.id), email: String(data.email), role: data.role, expires: data.exp };
  } catch {
    return null;
  }
}

export const dashboardPath = (role: string) => (role === "user" ? "/user/dashboard" : "/admin/dashboard");
