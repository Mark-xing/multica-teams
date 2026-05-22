"use client";

import { useEffect, useMemo } from "react";
import { I18nextProvider } from "react-i18next";

import { createI18nInstance } from "./instance";
import { normalizeLocale } from "./normalize";
import { writeLocale } from "./persist";
import type { Locale } from "./config";
import type { I18nEnv, I18nStorage } from "./types";

export interface I18nProviderProps {
  /** App env — picks the persistence channel for `languageChanged`. */
  env: I18nEnv;
  /**
   * Locale resolved by the caller before mount. Web passes the value computed
   * from `cookies()` in the server layout; Desktop passes the value returned
   * by `detectInitialLocale`. Either way, it is already normalized.
   */
  initialLocale: Locale;
  /**
   * Required when `env === 'desktop'`. Allows the platform to inject an
   * IPC-backed adapter; defaults to no-op when omitted (web doesn't need it).
   */
  storage?: I18nStorage;
  /**
   * Override the bundled resource tree (tests).
   */
  resources?: Parameters<typeof createI18nInstance>[0]["resources"];
  /**
   * Force `debug: true` on the i18next instance. Defaults to false; the kernel
   * intentionally avoids reading `process.env` to honour the headless rule.
   */
  dev?: boolean;
  children: React.ReactNode;
}

/**
 * Mounts an isolated i18next instance and wires up `languageChanged` to keep
 * `<html lang>` and the persistence layer in sync.
 *
 * The instance is created once per Provider mount via `useMemo`; subsequent
 * `initialLocale` changes do NOT re-create the instance — call `setLocale`
 * (from the future `useLocale` hook) to switch language at runtime.
 */
export function I18nProvider(props: I18nProviderProps) {
  const { env, initialLocale, storage, resources, dev = false, children } = props;

  // Memoize the instance per Provider mount. We deliberately do not include
  // `initialLocale` in the dep array: re-creating the instance on every
  // initial-locale change would lose listeners and unmount react-i18next
  // subscribers. Runtime switching is the job of `setLocale`.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const instance = useMemo(
    () => createI18nInstance({ locale: initialLocale, resources, dev }),
    [],
  );

  useEffect(() => {
    const handler = (lng: string) => {
      const next = normalizeLocale(lng);
      // Sync <html lang>. Server layout already set the initial value; this
      // covers post-mount `setLocale()` calls.
      if (typeof document !== "undefined") {
        document.documentElement.lang = next;
      }
      // Persist. setLocale also writes (defence in depth) but doing it here
      // keeps the persistence consistent for any code path that calls
      // `instance.changeLanguage` directly.
      writeLocale(next, { env, storage });
    };

    instance.on("languageChanged", handler);
    return () => {
      instance.off("languageChanged", handler);
    };
  }, [instance, env, storage]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
