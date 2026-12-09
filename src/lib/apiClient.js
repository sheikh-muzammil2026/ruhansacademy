const DEFAULT_API_ORIGIN = "http://localhost:5000";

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
  return normalizeOrigin(
    process.env.API_BASE_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      DEFAULT_API_ORIGIN
  );
}

export function getPublicApiOrigin() {
  return normalizeOrigin(process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_ORIGIN);
}

export function getServerApiBaseUrl() {
  return `${getServerApiOrigin()}/api/v1`;
}

export function getPublicApiBaseUrl() {
  return `${getPublicApiOrigin()}/api/v1`;
}

export function getServerAuthBaseUrl() {
  return `${getServerApiOrigin()}/api/auth`;
}

export function getPublicAuthBaseUrl() {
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
