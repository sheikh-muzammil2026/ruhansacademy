const DEFAULT_API_ORIGIN = "http://localhost:5000";

let warnedMissingServerOrigin = false;

function normalizeOrigin(url) {
  return String(url || DEFAULT_API_ORIGIN)
    .trim()
    .replace(/\/api\/v1\/?$/i, "")
    .replace(/\/api\/?$/i, "")
    .replace(/\/+$/, "");
}

function normalizePath(path) {
  return `/${String(path || "").replace(/^\/+/, "")}`;
}

export function getServerApiOrigin() {
  const configured = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_URL;
  if (
    !configured &&
    process.env.NODE_ENV === "production" &&
    !warnedMissingServerOrigin
  ) {
    warnedMissingServerOrigin = true;
    console.error(
      "[apiClient] Missing API_BASE_URL / NEXT_PUBLIC_API_URL in production; falling back to localhost."
    );
  }
  return normalizeOrigin(configured || DEFAULT_API_ORIGIN);
}

export function getPublicApiOrigin() {
  if (typeof window !== "undefined") {
    return "";
  }
  return normalizeOrigin(process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_ORIGIN);
}

export function getServerApiBaseUrl() {
  return `${getServerApiOrigin()}/api/v1`;
}

export function getPublicApiBaseUrl() {
  // In the browser, route through Next.js same-origin rewrites so auth cookies stay first-party.
  if (typeof window !== "undefined") {
    return "/api/v1";
  }
  return `${getPublicApiOrigin()}/api/v1`;
}

export function getServerAuthBaseUrl() {
  return `${getServerApiOrigin()}/api/auth`;
}

export function getPublicAuthBaseUrl() {
  // In the browser, route through Next.js same-origin rewrites so Better Auth cookies are bound to the frontend origin.
  if (typeof window !== "undefined") {
    return "/api/auth";
  }
  return `${getPublicApiOrigin()}/api/auth`;
}

export async function serverApiFetch(path, options = {}) {
  const baseUrl = getServerApiBaseUrl();
  const url = `${baseUrl}${normalizePath(path)}`;

  const { headers = {}, ...rest } = options;

  const response = await fetch(url, {
    ...rest,
    headers: {
      Accept: "application/json",
      ...headers,
    },
  });

  if (!response.ok) {
    let errorMessage = `API request failed with status ${response.status}`;
    try {
      const errBody = await response.json();
      if (errBody?.message) errorMessage = errBody.message;
    } catch {
      // Ignore non-JSON error body
    }
    throw new Error(errorMessage);
  }

  return response.json();
}
