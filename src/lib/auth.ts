import { useEffect, useState } from "react";

export type Role = "admin" | "counselor";
export interface AuthUser {
  email: string;
  name: string;
  role: Role;
}

const KEY = "wellmind:auth";

export function getAuth(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function setAuth(user: AuthUser | null) {
  if (typeof window === "undefined") return;

  const setStorage = (storage: Storage, value: string) => {
    try {
      storage.setItem(KEY, value);
      return true;
    } catch (error) {
      return false;
    }
  };

  if (user) {
    const payload = JSON.stringify(user);
    if (!setStorage(localStorage, payload) && !setStorage(sessionStorage, payload)) {
      console.warn("Unable to persist auth in localStorage or sessionStorage.");
    }
  } else {
    localStorage.removeItem(KEY);
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      // ignore
    }
  }

  window.dispatchEvent(new Event("wellmind:auth"));
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  useEffect(() => {
    setUser(getAuth());
    const handler = () => setUser(getAuth());
    window.addEventListener("wellmind:auth", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("wellmind:auth", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);
  return user;
}