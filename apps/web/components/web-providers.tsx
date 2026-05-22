"use client";

import { Suspense } from "react";
import { CoreProvider } from "@multica/core/platform";
import { I18nProvider, type Locale } from "@multica/core/i18n";
import { WebNavigationProvider } from "@/platform/navigation";
import {
  setLoggedInCookie,
  clearLoggedInCookie,
} from "@/features/auth/auth-cookie";
import { PageviewTracker } from "./pageview-tracker";

// Legacy token in localStorage → keep this session in token mode so users who
// logged in before the cookie-auth migration stay authed. They migrate to
// cookie mode on their next logout/login cycle (logout clears multica_token).
// Sunset: once telemetry shows <1% of sessions still carry multica_token,
// delete this branch and hard-code `cookieAuth` — the localStorage token is
// XSS-exposed and is the exact thing the cookie migration exists to remove.
function hasLegacyToken(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(window.localStorage.getItem("multica_token"));
  } catch {
    return false;
  }
}

// Derive WebSocket URL from the page origin so self-hosted / LAN deployments
// work without explicit NEXT_PUBLIC_WS_URL.  The Next.js rewrite rule
// (/ws → backend) handles proxying.
function deriveWsUrl(): string | undefined {
  if (process.env.NEXT_PUBLIC_WS_URL) return process.env.NEXT_PUBLIC_WS_URL;
  if (typeof window === "undefined") return undefined;
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${proto}//${window.location.host}/ws`;
}

export interface WebProvidersProps {
  /**
   * Locale resolved server-side from cookie + Accept-Language. The client
   * I18nProvider initializes its i18next instance with the same value, so
   * `<html lang>` on the server and the first `t(...)` call on the client
   * render identical text — no FOUC, no hydration mismatch.
   */
  initialLocale: Locale;
  children: React.ReactNode;
}

export function WebProviders({ initialLocale, children }: WebProvidersProps) {
  const cookieAuth = !hasLegacyToken();
  return (
    <CoreProvider
      apiBaseUrl={process.env.NEXT_PUBLIC_API_URL}
      wsUrl={deriveWsUrl()}
      cookieAuth={cookieAuth}
      onLogin={setLoggedInCookie}
      onLogout={clearLoggedInCookie}
    >
      <I18nProvider env="web" initialLocale={initialLocale}>
        {/* Suspense boundary is required by Next.js for useSearchParams in
            a client component mounted this high in the tree. */}
        <Suspense fallback={null}>
          <PageviewTracker />
        </Suspense>
        <WebNavigationProvider>{children}</WebNavigationProvider>
      </I18nProvider>
    </CoreProvider>
  );
}
