// Admin session handling for the Iron Addicts backend
// (github.com/rahulsourv/iron-addict-backend).

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://iron-addict-backend.onrender.com").replace(/\/+$/, "");

const STORAGE_KEY = "iron-addicts-admin";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "SUPER_ADMIN";
  lastLoginAt: string | null;
};

export type AdminSession = {
  accessToken: string;
  expiresAt: number;
  user: AdminUser;
};

/** An API error with the backend's machine-readable code. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export function getSession(): AdminSession | null {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as AdminSession | null;
    if (!session?.accessToken || session.expiresAt <= Date.now()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function saveSession(session: AdminSession) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY);
}

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && typeof init.body === "string") headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/v1${path}`, { ...init, headers });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", "Can't reach the server. Check your connection and try again.");
  }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.success) {
    throw new ApiError(
      response.status,
      body?.code ?? "UNKNOWN_ERROR",
      body?.message ?? "Something went wrong. Try again.",
    );
  }
  return body.data as T;
}

/** Calls an admin endpoint; a rejected session is cleared so the caller can send the user to login. */
export async function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const session = getSession();
  if (!session) throw new ApiError(401, "UNAUTHORIZED", "Please log in again.");
  try {
    return await request<T>(path, init, session.accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) clearSession();
    throw error;
  }
}

export async function login(email: string, password: string): Promise<AdminSession> {
  const data = await request<{ accessToken: string; expiresIn: number; user: AdminUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const session = {
    accessToken: data.accessToken,
    // Renew a minute early so a request never goes out with a token about to expire.
    expiresAt: Date.now() + (data.expiresIn - 60) * 1000,
    user: data.user,
  };
  saveSession(session);
  return session;
}

/** Friendlier wording for the login screen. */
export function loginErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Something went wrong. Try again.";
  switch (error.code) {
    case "INVALID_CREDENTIALS":
      return "Wrong email or password.";
    case "VALIDATION_ERROR":
      return "Enter a valid email and your password.";
    case "RATE_LIMIT_EXCEEDED":
      return "Too many attempts. Wait 15 minutes and try again.";
    case "AUTH_UNAVAILABLE":
      return "Admin login isn't set up on the server yet.";
    default:
      return error.message;
  }
}
