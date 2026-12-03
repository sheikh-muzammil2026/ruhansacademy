import { NextResponse } from "next/server";

const PRIMARY_COOKIE = "ra_auth_token";
const LEGACY_COOKIE = "ra_admin_token";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(
    request.cookies.get(PRIMARY_COOKIE)?.value ||
      request.cookies.get(LEGACY_COOKIE)?.value
  );

  // Redirect already authenticated visitors away from /login and /register
  if (pathname === "/login" || pathname === "/register") {
    if (hasSessionCookie) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // Canonicalize legacy /admin/login to /login
  if (pathname === "/admin/login") {
    const target = hasSessionCookie ? "/admin" : "/login";
    return NextResponse.redirect(new URL(target, request.url));
  }

  // Protect all /admin/* routes
  if (pathname.startsWith("/admin") && !hasSessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login", "/register"],
};
