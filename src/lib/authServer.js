import { cookies } from "next/headers";
import siteConfig from "@/config/siteConfig";
import { getServerAuthBaseUrl } from "@/lib/apiClient";

export async function getSessionCookieHeader() {
  const cookieStore = await cookies();
  const primary = cookieStore.get(siteConfig.authCookieName)?.value;
  if (primary) {
    return `${siteConfig.authCookieName}=${primary}`;
  }

  const legacy = cookieStore.get(siteConfig.legacyAuthCookieName)?.value;
  if (legacy) {
    return `${siteConfig.legacyAuthCookieName}=${legacy}`;
  }

  return null;
}

export async function getCurrentUser() {
  try {
    const cookieHeader = await getSessionCookieHeader();
    if (!cookieHeader) {
      return null;
    }

    const url = `${getServerAuthBaseUrl()}/me`;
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
