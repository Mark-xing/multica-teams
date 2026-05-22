/**
 * Locale persistence — the only module that touches external storage.
 *
 * - Web env  → writes a first-party cookie readable from JS (`document.cookie`)
 *              with `Path=/`, `SameSite=Lax`, `max-age=COOKIE_MAX_AGE`.
 *              Server reads the same cookie via Next.js `cookies()`.
 * - Desktop  → writes via the injected StorageAdapter (Electron renderer's
 *              localStorage by default, but the platform layer can swap in
 *              an IPC-backed adapter without touching this module).
 *
 * The kernel deliberately never reads `document.cookie` for desktop and never
 * touches localStorage directly — keeps `packages/core` headless.
 */

import { COOKIE_MAX_AGE, COOKIE_NAME, STORAGE_KEY, type Locale } from "./config";
import type { I18nEnv, I18nStorage } from "./types";

export interface WriteLocaleOptions {
  env: I18nEnv;
  storage?: I18nStorage;
}

/**
 * Persist the chosen locale to the medium appropriate for `env`.
 *
 * SSR-safe: when `env === 'web'` and `document` is unavailable (RSC, tests),
 * the call is a no-op rather than throwing. Callers are expected to invoke
 * this from event handlers or effects, where `document` is always defined.
 */
export function writeLocale(locale: Locale, options: WriteLocaleOptions): void {
  const { env, storage } = options;

  if (env === "web") {
    if (typeof document === "undefined") return;
    // Encode value defensively even though Locale is a closed set today.
    const value = encodeURIComponent(locale);
    document.cookie = [
      `${COOKIE_NAME}=${value}`,
      `Path=/`,
      `Max-Age=${COOKIE_MAX_AGE}`,
      `SameSite=Lax`,
    ].join("; ");
    return;
  }

  // Desktop branch — StorageAdapter is required.
  if (!storage) {
    if (typeof console !== "undefined") {
      console.warn(
        "[i18n] writeLocale(env='desktop') called without a storage adapter; locale will not persist.",
      );
    }
    return;
  }
  storage.setItem(STORAGE_KEY, locale);
}

/**
 * Read the persisted locale (raw, unnormalized). The caller is expected to
 * pipe the result through `normalizeLocale()` before consuming.
 */
export function readPersistedLocale(options: WriteLocaleOptions): string | null {
  const { env, storage } = options;

  if (env === "web") {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`),
    );
    const raw = match?.[1];
    return raw ? decodeURIComponent(raw) : null;
  }

  if (!storage) return null;
  return storage.getItem(STORAGE_KEY);
}
