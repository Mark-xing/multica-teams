/**
 * Public entry point of the i18n kernel — `@multica/core/i18n`.
 *
 * Phase 1 surface (T1-T6): constants, types, normalize, detect, persist,
 * Provider, hooks. Subsequent phases add `useErrorMessage` (T5/T17) and
 * the typed Resources/Namespace bound to the populated dictionary tree.
 *
 * Server-only helpers (cookie/Accept-Language readers) live in
 * `@multica/core/i18n/server` to keep React/i18next out of RSC bundles.
 */

export {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  COOKIE_NAME,
  COOKIE_MAX_AGE,
  STORAGE_KEY,
  NAMESPACES,
  DEFAULT_NAMESPACE,
  type Locale,
  type Namespace,
} from "./config";

export type { I18nEnv, I18nStorage, Resources } from "./types";

export { normalizeLocale } from "./normalize";

export { detectInitialLocale, type DetectInitialLocaleOptions } from "./detect";

export { writeLocale, readPersistedLocale, type WriteLocaleOptions } from "./persist";

export { createI18nInstance, type CreateI18nInstanceOptions } from "./instance";

export { I18nProvider, type I18nProviderProps } from "./provider";

export { useT, useLocale, type UseLocaleResult } from "./hooks";

export { default as resources } from "./locales";
