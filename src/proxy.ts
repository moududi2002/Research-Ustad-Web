import { NextResponse, type NextRequest } from "next/server";
import { PAYMENT_COOKIE, paymentSessionOpen } from "@/lib/payment/session";
import { dashboardPath, readToken, TOKEN_COOKIE } from "@/lib/session";

/** Sends signed-out visitors to the login page and keeps each role in its own area. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/payment/")) {
    return paymentSessionOpen(request.cookies.get(PAYMENT_COOKIE)?.value)
      ? NextResponse.next()
      : NextResponse.redirect(new URL("/payment/login", request.url));
  }
  const session = readToken(request.cookies.get(TOKEN_COOKIE)?.value);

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

export const config = { matcher: ["/admin/:path*", "/user/:path*", "/payment/dashboard/:path*"] };
