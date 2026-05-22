/**
 * Initial-locale detection — used at app boot to pick a starting Locale.
 *
 * Priority (per PRD §6 / architecture C):
 *   web env:
 *     1. cookieValue (passed in by the caller; on the client they may also
 *        rely on `readPersistedLocale` to fish it out of document.cookie).
 *     2. navigator.language
 *     3. DEFAULT_LOCALE
 *   desktop env:
 *     1. storage.getItem(STORAGE_KEY)
 *     2. navigator.language
 *     3. DEFAULT_LOCALE
 *
 * SSR-safe: never references browser globals when they are absent.
 */

import { DEFAULT_LOCALE, type Locale } from "./config";
import { normalizeLocale } from "./normalize";
import { readPersistedLocale } from "./persist";
import type { I18nEnv, I18nStorage } from "./types";

export interface DetectInitialLocaleOptions {
  env: I18nEnv;
  /** When provided, takes precedence over reading from `document.cookie`. */
  cookieValue?: string | null;
  /** Required for env='desktop'; ignored for env='web'. */
  storage?: I18nStorage;
}

function getNavigatorLanguage(): string | null {
  if (typeof navigator === "undefined") return null;
  // navigator.languages is the ordered list; fall back to single .language.
  const langs = (navigator as Navigator & { languages?: readonly string[] })
    .languages;
  if (langs && langs.length > 0) return langs[0] ?? null;
  return navigator.language ?? null;
}

export function detectInitialLocale(
  options: DetectInitialLocaleOptions,
): Locale {
  const { env, cookieValue, storage } = options;

  if (env === "web") {
    if (cookieValue !== undefined && cookieValue !== null) {
      return normalizeLocale(cookieValue);
    }
    // On client, try document.cookie as a secondary source.
    const persisted = readPersistedLocale({ env: "web" });
    if (persisted) return normalizeLocale(persisted);

    const nav = getNavigatorLanguage();
    if (nav) return normalizeLocale(nav);
    return DEFAULT_LOCALE;
  }

  // desktop
  const persisted = readPersistedLocale({ env: "desktop", storage });
  if (persisted) return normalizeLocale(persisted);

  const nav = getNavigatorLanguage();
  if (nav) return normalizeLocale(nav);
  return DEFAULT_LOCALE;
}
