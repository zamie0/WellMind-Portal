const env = (
  import.meta as ImportMeta & {
    env?: { VITE_API_URL?: string; DEV?: boolean };
  }
).env;

const configuredApiUrl = String(env?.VITE_API_URL || "").trim();
const defaultLocalApiUrl = "http://localhost:5002";

function resolveApiBaseUrl() {
  if (typeof window === "undefined") {
    return configuredApiUrl.replace(/\/$/, "");
  }

  const hostname = window.location.hostname;
  const isLocalHost = hostname === "localhost" || hostname === "127.0.0.1";

  if (isLocalHost && !configuredApiUrl) {
    return defaultLocalApiUrl;
  }

  return configuredApiUrl.replace(/\/$/, "");
}

const API_BASE_URL = resolveApiBaseUrl();

function resolveRequestUrl(path: string) {
  if (!path.startsWith("/") || API_BASE_URL) {
    return `${API_BASE_URL}${path}`;
  }

  return path;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const requestUrl = resolveRequestUrl(path);

  let response: Response;
  try {
    response = await fetch(requestUrl, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error(`Unable to connect to API (${requestUrl}). Ensure backend server is running.`);
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => ({}))
    : await response.text().catch(() => "");

  if (!response.ok) {
    const messageFromObject =
      typeof payload === "object" && payload && "message" in payload
        ? String((payload as { message?: string }).message || "").trim()
        : "";

    const messageFromText = typeof payload === "string" ? payload.trim() : "";
    const isHtmlPayload = /<!doctype html|<html[\s>]/i.test(messageFromText);

    const message =
      messageFromObject ||
      (isHtmlPayload ? "" : messageFromText) ||
      `Request failed (${response.status})`;

    throw new Error(message);
  }

  return (typeof payload === "object" ? payload : {}) as T;
}

export { API_BASE_URL };
