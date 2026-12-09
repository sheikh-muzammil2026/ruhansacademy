import { getPublicApiBaseUrl, getPublicAuthBaseUrl } from "@/lib/apiClient";

async function jsonAuthRequest(baseUrl, path, options = {}) {
  const normalizedPath = `/${String(path || "").replace(/^\/+/, "")}`;
  const url = `${baseUrl}${normalizedPath}`;

  const { method = "POST", body } = options;
  const headers = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      credentials: "include",
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    const networkError = new Error(
      "Unable to reach the authentication server. Please check your connection and try again."
    );
    networkError.status = 0;
    networkError.code = "NETWORK_ERROR";
    throw networkError;
  }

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
    const authError = new Error(errorMessage);
    authError.status = response.status;
    authError.code = payload?.code || payload?.error?.code || "";
    throw authError;
  }

  return payload;
}

function betterAuthFetch(path, options = {}) {
  return jsonAuthRequest(getPublicAuthBaseUrl(), path, options);
}

function apiAuthFetch(path, options = {}) {
  return jsonAuthRequest(`${getPublicApiBaseUrl()}/auth`, path, options);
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

export function getAccountProfile() {
  return apiAuthFetch("/me", {
    method: "GET",
  });
}

export function requestPasswordReset({ email }) {
  return apiAuthFetch("/forgot-password", {
    method: "POST",
    body: {
      email: String(email || "").trim().toLowerCase(),
    },
  });
}

export function resetPasswordWithOtp({ email, otp, newPassword }) {
  return apiAuthFetch("/reset-password", {
    method: "POST",
    body: {
      email: String(email || "").trim().toLowerCase(),
      otp: String(otp || "").trim(),
      newPassword: String(newPassword || ""),
    },
  });
}
