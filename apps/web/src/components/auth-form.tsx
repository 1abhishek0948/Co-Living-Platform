"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { UserRole } from "@coliving/shared";

import { useAuth } from "./auth-provider";

type AuthFormMode = "login" | "signup";

const defaultSignupState = {
  fullName: "",
  email: "",
  password: "",
  city: "Bengaluru",
  role: "SEEKER" as UserRole
};

export const AuthForm = ({ mode }: { mode: AuthFormMode }) => {
  const router = useRouter();
  const { hydrated, login, register, session } = useAuth();
  const [loginState, setLoginState] = useState({
    email: "maya@coliving.dev",
    password: "demo12345"
  });
  const [signupState, setSignupState] = useState(defaultSignupState);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (isLogin) {
        await login(loginState);
      } else {
        await register(signupState);
      }

      router.push("/profile");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">{isLogin ? "Account Login" : "Create Account"}</p>
        <h2>{isLogin ? "Log in to continue" : "Create a new account"}</h2>
        <p className="muted">
          {isLogin
            ? "Use one of the seeded accounts or the account you created from this form."
            : "This starter flow creates a local account against the mock API and signs you in immediately."}
        </p>

        {hydrated && session ? (
          <div className="auth-status">
            <p>
              You are already signed in as <strong>{session.user.fullName}</strong>.
            </p>
            <Link href="/profile" className="button">
              Go to profile
            </Link>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            {isLogin ? null : (
              <>
                <label className="field">
                  <span>Full name</span>
                  <input
                    className="input"
                    name="fullName"
                    value={signupState.fullName}
                    onChange={(event) =>
                      setSignupState((current) => ({
                        ...current,
                        fullName: event.target.value
                      }))
                    }
                    placeholder="Aarav Singh"
                    required
                  />
                </label>

                <label className="field">
                  <span>City</span>
                  <input
                    className="input"
                    name="city"
                    value={signupState.city}
                    onChange={(event) =>
                      setSignupState((current) => ({
                        ...current,
                        city: event.target.value
                      }))
                    }
                    placeholder="Bengaluru"
                    required
                  />
                </label>

                <label className="field">
                  <span>Account type</span>
                  <select
                    className="input"
                    name="role"
                    value={signupState.role}
                    onChange={(event) =>
                      setSignupState((current) => ({
                        ...current,
                        role: event.target.value as UserRole
                      }))
                    }
                  >
                    <option value="SEEKER">Seeker</option>
                    <option value="OWNER">Owner</option>
                  </select>
                </label>
              </>
            )}

            <label className="field">
              <span>Email</span>
              <input
                className="input"
                name="email"
                type="email"
                value={isLogin ? loginState.email : signupState.email}
                onChange={(event) =>
                  isLogin
                    ? setLoginState((current) => ({
                        ...current,
                        email: event.target.value
                      }))
                    : setSignupState((current) => ({
                        ...current,
                        email: event.target.value
                      }))
                }
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                className="input"
                name="password"
                type="password"
                value={isLogin ? loginState.password : signupState.password}
                onChange={(event) =>
                  isLogin
                    ? setLoginState((current) => ({
                        ...current,
                        password: event.target.value
                      }))
                    : setSignupState((current) => ({
                        ...current,
                        password: event.target.value
                      }))
                }
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
            </label>

            {error ? <p className="form-error">{error}</p> : null}

            <button className="button auth-submit" type="submit" disabled={submitting}>
              {submitting
                ? isLogin
                  ? "Logging in..."
                  : "Creating account..."
                : isLogin
                  ? "Login"
                  : "Create account"}
            </button>

            <p className="form-note">
              {isLogin ? "Demo account:" : "Already have an account?"}{" "}
              {isLogin ? (
                <>
                  <strong>maya@coliving.dev</strong> / <strong>demo12345</strong>
                </>
              ) : (
                <Link href="/login">Log in</Link>
              )}
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
