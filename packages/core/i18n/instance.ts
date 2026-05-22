/**
 * i18next instance factory.
 *
 * IMPORTANT: We use `i18next.createInstance()` rather than the global
 * `i18next` singleton. In Next.js App Router each RSC request runs on the
 * server in the same Node process; sharing a single mutable i18next instance
 * across concurrent requests would leak the active language between users.
 * `createInstance()` produces an isolated, request-/mount-local instance.
 *
 * The provider mounts one instance per React tree (memoized by initialLocale)
 * and tears it down with the tree — no `globalThis` registration.
 */

import i18next, { type i18n as I18nInstance } from "i18next";
import { initReactI18next } from "react-i18next";

import {
  DEFAULT_LOCALE,
  DEFAULT_NAMESPACE,
  NAMESPACES,
  type Locale,
} from "./config";
import baseResources from "./locales";

export interface CreateI18nInstanceOptions {
  /** Initial language. Required — caller must pass an already-normalized Locale. */
  locale: Locale;
  /**
   * Optional resource override. Defaults to the bundled tree from
   * `./locales`. Tests pass slimmed-down trees here.
   */
  resources?: Record<string, Record<string, Record<string, unknown>>>;
  /** Toggles i18next's `debug: true`. */
  dev?: boolean;
}

/**
 * Create an isolated i18next instance bound to react-i18next.
 *
 * The returned instance is initialised synchronously: dictionaries are
 * bundled JS, no async backend, so the very first `t(...)` call returns
 * the right language without flicker.
 */
export function createI18nInstance(
  options: CreateI18nInstanceOptions,
): I18nInstance {
  const {
    locale,
    resources = baseResources as unknown as CreateI18nInstanceOptions["resources"],
    dev = false,
  } = options;

  const instance = i18next.createInstance();

  // initReactI18next mutates the instance to attach the react-i18next bridge.
  // We chain `.use()` then `.init()` synchronously — i18next's init is sync
  // when `resources` is provided inline (no http backend involved).
  instance.use(initReactI18next).init({
    lng: locale,
    fallbackLng: DEFAULT_LOCALE,
    defaultNS: DEFAULT_NAMESPACE,
    ns: [...NAMESPACES],
    resources,
    interpolation: {
      // React already escapes; double-escaping breaks `{{name}}` rendering.
      escapeValue: false,
    },
    debug: dev,
    returnNull: false,
    react: {
      // Avoid Suspense — dictionaries are bundled, nothing to wait for.
      useSuspense: false,
    },
  });

  return instance;
}
