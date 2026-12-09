import { getPublicAuthBaseUrl } from "@/lib/apiClient";

async function betterAuthFetch(path, options = {}) {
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
    const errorMessage =
      payload?.message ||
      payload?.error?.message ||
      `Authentication request failed (${response.status})`;
    throw new Error(errorMessage);
  }

  return payload;
}

export function registerAccount({ fullName, name, email, phone, password }) {
  // Never pass a client-supplied role; Better Auth server hooks enforce role: "guest"
  return betterAuthFetch("/sign-up/email", {
    method: "POST",
    body: {
      name: String(fullName || name || "").trim(),
      email: String(email || "").trim().toLowerCase(),
      phone: String(phone || "").trim(),
      password: String(password || ""),
    },
  });
}

export function loginAccount({ email, identifier, password }) {
  return betterAuthFetch("/sign-in/email", {
    method: "POST",
    body: {
      email: String(email || identifier || "").trim().toLowerCase(),
      password: String(password || ""),
    },
  });
}

export function logoutAccount() {
  return betterAuthFetch("/sign-out", {
    method: "POST",
    body: {},
  });
}

export function getClientSession() {
  return betterAuthFetch("/get-session", {
    method: "GET",
  });
}
