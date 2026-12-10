import { NextResponse } from "next/server";

const BETTER_AUTH_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

function hasBetterAuthSessionCookie(request) {
  return request.cookies
    .getAll()
    .some(
      (cookie) =>
        Boolean(cookie.value) &&
        (BETTER_AUTH_COOKIE_NAMES.includes(cookie.name) ||
          cookie.name.includes("better-auth.session_token"))
    );
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = hasBetterAuthSessionCookie(request);

  // Canonicalize legacy /admin/login to /login (live session check happens on /login)
  if (pathname === "/admin/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Canonicalize legacy /admin/* paths to /dashboard/admin/*
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const suffix = pathname === "/admin" ? "" : pathname.slice("/admin".length);
    const nextAdminPath = `/dashboard/admin${suffix}`;

    if (!hasSessionCookie) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", nextAdminPath);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.redirect(new URL(nextAdminPath, request.url));
  }

  // Protect all /dashboard and /dashboard/** routes at edge layer;
  // Server Components perform live Better Auth + MongoDB role/status verification.
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    if (!hasSessionCookie) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
