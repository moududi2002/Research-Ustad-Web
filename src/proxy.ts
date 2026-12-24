import { NextResponse, type NextRequest } from "next/server";
import { dashboardPath, readToken, TOKEN_COOKIE } from "@/lib/session";

/** Sends signed-out visitors to the login page and keeps each role in its own area. */
export function proxy(request: NextRequest) {
  const session = readToken(request.cookies.get(TOKEN_COOKIE)?.value);
  const { pathname } = request.nextUrl;

  if (!session) {
    const login = new URL("/login", request.url);
    login.searchParams.set("redirectPath", pathname);
    return NextResponse.redirect(login);
  }
  const home = dashboardPath(session.role);
  if (pathname.split("/")[1] !== home.split("/")[1]) {
    return NextResponse.redirect(new URL(home, request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/user/:path*"] };
