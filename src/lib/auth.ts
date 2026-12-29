export type Door = "user" | "politician" | "party";

export const SESSION_KEY = "netamanch.session";

export type Session = {
  door: Door;
  email: string;
  name: string;
};

export const DEMO_ACCOUNTS: Record<Door, { email: string; name: string }> = {
  user: { email: "you@netamanch.app", name: "Neta Manch user" },
  politician: { email: "neta@netamanch.app", name: "Aarav Sharma" },
  party: { email: "party@netamanch.app", name: "Sample political party" },
};

export function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function writeSession(session: Session) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  window.localStorage.removeItem(SESSION_KEY);
}
