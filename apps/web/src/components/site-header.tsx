"use client";

import Link from "next/link";

import { useAuth } from "./auth-provider";

export const SiteHeader = () => {
  const { hydrated, logout, session } = useAuth();

  return (
    <header className="site-header">
      <a href="/" className="brand brand-link">
        <div>
          <h1>Co-Living Space Platform</h1>
          <p>Discovery, matching, trust, and owner operations.</p>
        </div>
      </a>

      <div className="header-right">
        <nav className="site-nav">
          <Link href="/">Overview</Link>
          <Link href="/discover">Discover</Link>
          <Link href="/matching">Matching</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/owners">Owners</Link>
        </nav>

        <div className="auth-actions">
          {hydrated && session ? (
            <>
              <div className="session-chip">
                <span className="session-label">Signed in as</span>
                <strong>{session.user.fullName}</strong>
              </div>
              <button type="button" className="ghost-button" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="ghost-link">
                Login
              </Link>
              <Link href="/signup" className="button auth-button">
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
