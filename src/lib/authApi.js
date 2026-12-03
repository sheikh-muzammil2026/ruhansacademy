import { getPublicAuthBaseUrl } from "@/lib/apiClient";

async function authFetch(path, options = {}) {
  const baseUrl = getPublicAuthBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

  const { method = "POST", body } = options;
  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    method,
    credentials: "include",
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      payload?.message || `Authentication request failed (${response.status})`
    );
  }

  return payload;
}

export function registerAccount(payload) {
  return authFetch("/register", {
    method: "POST",
    body: payload,
  });
}

export function loginAccount(payload) {
  return authFetch("/login", {
    method: "POST",
    body: payload,
  });
}

export function logoutAccount() {
  return authFetch("/logout", {
    method: "POST",
  });
}
