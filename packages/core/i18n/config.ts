/**
 * i18n constants — single source of truth for locale codes, cookie/storage keys
 * and namespaces. Imported by both runtime code and SSR cookie reader.
 */

export const SUPPORTED_LOCALES = ["en", "zh-CN"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie name written by Web env to persist user-selected locale. */
export const COOKIE_NAME = "multica-locale";

/** StorageAdapter key written by Desktop env. */
export const STORAGE_KEY = "multica-locale";

/** Cookie max-age in seconds (1 year). */
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * Canonical namespace list. Must stay in sync with locales/{en,zh-CN}/index.ts.
 * Phase 1 only declares the names — actual dictionaries land in T7-T17.
 */
export const NAMESPACES = [
  "common",
  "nav",
  "auth",
  "layout",
  "issues",
  "inbox",
  "agents",
  "settings",
  "runtimes",
  "editor",
  "landing",
  "errors",
] as const;

export type Namespace = (typeof NAMESPACES)[number];

export const DEFAULT_NAMESPACE: Namespace = "common";
