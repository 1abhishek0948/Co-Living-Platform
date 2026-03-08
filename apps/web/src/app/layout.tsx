import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AuthProvider } from "../components/auth-provider";
import { SiteHeader } from "../components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Co-Living Space Platform",
  description: "Discovery, matching, verification, and property operations for co-living."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="page-shell">
            <SiteHeader />
            <main className="page-content">{children}</main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
