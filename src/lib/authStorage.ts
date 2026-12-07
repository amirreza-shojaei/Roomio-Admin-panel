export type AuthUser = {
  id: number;
  username?: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  must_change_password?: boolean;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type AuthSession = {
  user: AuthUser;
  tokens: AuthTokens;
};

const STORAGE_KEY = "roomio-auth";

export function saveSession(
  session: AuthSession,
  remember = true
) {
  clearSession();

  const storage = remember ? localStorage : sessionStorage;

  storage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function getSession(): AuthSession | null {
  const raw =
    localStorage.getItem(STORAGE_KEY) ??
    sessionStorage.getItem(STORAGE_KEY);

  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    clearSession();
    return null;
  }
}

export function updateAccessToken(access: string) {
  const session = getSession();

  if (!session) return;

  session.tokens.access = access;

  const storage = localStorage.getItem(STORAGE_KEY)
    ? localStorage
    : sessionStorage;

  storage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
}