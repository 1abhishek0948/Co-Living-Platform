"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

import type { AuthSession, LoginInput, RegisterAccountInput } from "@coliving/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const SESSION_STORAGE_KEY = "coliving.auth.session";

type AuthContextValue = {
  hydrated: boolean;
  session: AuthSession | null;
  login: (input: LoginInput) => Promise<AuthSession>;
  register: (input: RegisterAccountInput) => Promise<AuthSession>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const parseErrorMessage = async (response: Response) => {
  try {
    const payload = (await response.json()) as { message?: string };
    return payload.message ?? "The request failed.";
  } catch {
    return "The request failed.";
  }
};

const postJson = async <T,>(path: string, body: unknown) => {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  return (await response.json()) as T;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedValue = window.localStorage.getItem(SESSION_STORAGE_KEY);

    if (storedValue) {
      try {
        setSession(JSON.parse(storedValue) as AuthSession);
      } catch {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    }

    setHydrated(true);
  }, []);

  const persistSession = (nextSession: AuthSession | null) => {
    setSession(nextSession);

    if (nextSession) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
      return;
    }

    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const login = async (input: LoginInput) => {
    const nextSession = await postJson<AuthSession>("/auth/login", input);
    persistSession(nextSession);
    return nextSession;
  };

  const register = async (input: RegisterAccountInput) => {
    const nextSession = await postJson<AuthSession>("/auth/register", input);
    persistSession(nextSession);
    return nextSession;
  };

  const logout = () => {
    persistSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        hydrated,
        session,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
};
