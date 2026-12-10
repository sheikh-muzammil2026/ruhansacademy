import { getPublicApiBaseUrl } from "@/lib/apiClient";

export async function revalidateHomepageCache() {
  try {
    await fetch("/api/revalidate", {
      method: "POST",
      credentials: "include",
    });
  } catch {
    // Non-blocking cache refresh
  }
}

export async function adminRequest(path, options = {}) {
  const baseUrl = getPublicApiBaseUrl();
  const normalizedPath = `/${String(path || "").replace(/^\/+/, "")}`;
  const url = `${baseUrl}${normalizedPath}`;

  const {
    method = "GET",
    body,
    isFormData = false,
    revalidate = method !== "GET",
  } = options;

  const headers = {
    Accept: "application/json",
  };

  if (!isFormData && body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    method,
    credentials: "include",
    headers,
    body:
      body === undefined
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      payload?.message || `Request failed with status ${response.status}`
    );
  }

  if (revalidate) {
    await revalidateHomepageCache();
  }

  return payload;
}
