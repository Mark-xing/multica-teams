/**
 * SSR-safe helpers for reading the locale on the server (Next.js RSC, edge,
 * tests). This module MUST NOT import React, react-i18next, i18next, or any
 * browser API — apps/web/app/layout.tsx imports it from a Server Component.
 */

import { normalizeLocale } from "./normalize";
import type { Locale } from "./config";

// Re-export server-safe constants so RSC consumers (e.g. apps/web/app/layout.tsx)
// can import them WITHOUT pulling in the client barrel `@multica/core/i18n`,
// which transitively loads react-i18next / provider.tsx and breaks RSC because
// `createContext` is Client-only.
export { COOKIE_NAME, COOKIE_MAX_AGE, DEFAULT_LOCALE, SUPPORTED_LOCALES } from "./config";
export type { Locale, Namespace } from "./config";

/**
 * Read & normalize a raw cookie value (e.g. from Next.js `cookies()`).
 *
 * @param value Raw cookie value, or `undefined` when the cookie is absent.
 * @returns A canonical Locale ('en' | 'zh-CN').
 */
export function readLocaleFromCookie(
  value: string | null | undefined,
): Locale {
  return normalizeLocale(value);
}

/**
 * Pick a Locale from an Accept-Language header.
 *
 * Used as a server-side fallback when no cookie is present so first-time
 * visitors land on a sensible default. Pure function — no React, no fetch.
 *
 * @param header Raw Accept-Language header (e.g. "zh-CN,zh;q=0.9,en;q=0.8").
 * @returns The first matched Locale, or `null` if none of the entries map.
 */
export function readLocaleFromAcceptLanguage(
  header: string | null | undefined,
): Locale | null {
  if (!header) return null;

  const entries = header
    .split(",")
    .map((part) => {
      const [tagRaw, ...params] = part.trim().split(";");
      const tag = (tagRaw ?? "").trim();
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const qStr = qParam?.split("=")[1];
      const q = qStr ? Number.parseFloat(qStr) : 1;
      return { tag, q: Number.isFinite(q) ? q : 0 };
    })
    .filter((e) => e.tag.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of entries) {
    const lower = tag.toLowerCase();
    if (
      lower === "zh" ||
      lower.startsWith("zh-") ||
      lower.startsWith("zh_")
    ) {
      return "zh-CN";
    }
    if (
      lower === "en" ||
      lower.startsWith("en-") ||
      lower.startsWith("en_")
    ) {
      return "en";
    }
  }
  return null;
}

/**
 * Resolve the SSR locale by combining cookie (highest priority) and
 * Accept-Language header (fallback). The resulting Locale is what
 * `<html lang>` should be rendered with on the server.
 */
export function resolveServerLocale(input: {
  cookieValue?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const fromCookie = input.cookieValue ? normalizeLocale(input.cookieValue) : null;
  // We can't tell "cookie absent" vs "cookie was 'en'" from normalizeLocale's
  // output alone (both → 'en'), so check the raw input first.
  if (input.cookieValue) {
    return fromCookie as Locale;
  }
  const fromHeader = readLocaleFromAcceptLanguage(input.acceptLanguage);
  if (fromHeader) return fromHeader;
  return "en";
}
