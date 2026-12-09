import { NextResponse } from "next/server";

const BETTER_AUTH_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

function hasBetterAuthSessionCookie(request) {
  return BETTER_AUTH_COOKIE_NAMES.some((name) =>
    Boolean(request.cookies.get(name)?.value)
  );
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = hasBetterAuthSessionCookie(request);

  // Redirect authenticated visitors away from /login and /register
  if (pathname === "/login" || pathname === "/register") {
    if (hasSessionCookie) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Canonicalize legacy /admin/login to /login or /dashboard
  if (pathname === "/admin/login") {
    const target = hasSessionCookie ? "/dashboard" : "/login";
    return NextResponse.redirect(new URL(target, request.url));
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
  // Server Components perform live Better Auth + MongoDB role verification.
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
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/register"],
};
