import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_ROUTES, BETTER_AUTH_COOKIES } from "@/lib/authConstants";
import { getServerApiBaseUrl } from "@/lib/apiClient";

// Scalable RBAC route map so future student, teacher, and parent dashboards
// can be enabled here without rewriting auth verification.
export const ROLE_DASHBOARD_MAP = Object.freeze({
  admin: AUTH_ROUTES.adminDashboard,
  guest: AUTH_ROUTES.dashboard,
  student: AUTH_ROUTES.dashboard,
  teacher: AUTH_ROUTES.dashboard,
  parent: AUTH_ROUTES.dashboard,
});

export function getDashboardPathForRole(role) {
  return ROLE_DASHBOARD_MAP[role] || AUTH_ROUTES.dashboard;
}

export async function getSessionCookieHeader() {
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  if (!allCookies || allCookies.length === 0) {
    return null;
  }

  const hasBetterAuthCookie = allCookies.some(
    (cookie) =>
      BETTER_AUTH_COOKIES.includes(cookie.name) ||
      cookie.name.includes("better-auth.session_token")
  );

  if (!hasBetterAuthCookie) {
    return null;
  }

  return allCookies.map((cookie) => `${cookie.name}=${cookie.value}`).join("; ");
}

export async function getCurrentUser() {
  try {
    const cookieHeader = await getSessionCookieHeader();
    if (!cookieHeader) {
      return null;
    }

    const url = `${getServerApiBaseUrl()}/auth/me`;
    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        Cookie: cookieHeader,
      },
    });

    if (!response.ok) {
      return null;
    }

    const payload = await response.json();
    return payload?.data || null;
  } catch {
    return null;
  }
}

export async function requireSessionUser(fromPath = "") {
  const user = await getCurrentUser();
  if (!user) {
    const target = fromPath
      ? `${AUTH_ROUTES.login}?from=${encodeURIComponent(fromPath)}`
      : AUTH_ROUTES.login;
    redirect(target);
  }
  return user;
}

export async function requireAdminUser(fromPath = AUTH_ROUTES.adminDashboard) {
  const user = await requireSessionUser(fromPath);
  if (user.role !== "admin") {
    redirect(AUTH_ROUTES.dashboard);
  }
  return user;
}
