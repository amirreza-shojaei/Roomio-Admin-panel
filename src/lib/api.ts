import {
  clearSession,
  getSession,
  updateAccessToken,
} from "./authStorage";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

type ApiOptions = RequestInit & {
  auth?: boolean;
  retry?: boolean;
};

async function refreshAccessToken(): Promise<string | null> {
  const session = getSession();

  if (!session?.tokens.refresh) return null;

  try {
    const response = await fetch(
      `${API_URL}/accounts/api/v1/refresh/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh: session.tokens.refresh,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.access) {
      clearSession();
      return null;
    }

    updateAccessToken(data.access);

    return data.access;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const {
    auth = true,
    retry = true,
    headers: customHeaders,
    ...fetchOptions
  } = options;

  const session = getSession();

  const headers = new Headers(customHeaders);
  headers.set("Content-Type", "application/json");

  if (auth && session?.tokens.access) {
    headers.set("Authorization", `Bearer ${session.tokens.access}`);
  }

  let response = await fetch(`${API_URL}${path}`, {
    ...fetchOptions,
    headers,
  });

  if (response.status === 401 && auth && retry) {
    const newAccess = await refreshAccessToken();

    if (newAccess) {
      headers.set("Authorization", `Bearer ${newAccess}`);

      response = await fetch(`${API_URL}${path}`, {
        ...fetchOptions,
        headers,
      });
    } else {
      clearSession();
    }
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data?.message ||
      data?.detail ||
      "خطایی در ارتباط با سرور رخ داده است.";

    throw new Error(message);
  }

  return data as T;
}