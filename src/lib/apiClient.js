const DEFAULT_API_URL = "http://localhost:5000/api/v1";

export function getServerApiBaseUrl() {
  return (
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_API_URL
  ).replace(/\/+$/, "");
}

export function getPublicApiBaseUrl() {
  return (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");
}

function toAuthBaseUrl(apiBaseUrl) {
  return apiBaseUrl.replace(/\/api\/v1$/i, "/api").replace(/\/+$/, "");
}

export function getServerAuthBaseUrl() {
  return `${toAuthBaseUrl(getServerApiBaseUrl())}/auth`;
}

export function getPublicAuthBaseUrl() {
  return `${toAuthBaseUrl(getPublicApiBaseUrl())}/auth`;
}

export async function serverApiFetch(path, options = {}) {
  const baseUrl = getServerApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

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
