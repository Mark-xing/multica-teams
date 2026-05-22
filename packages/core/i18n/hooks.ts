"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { DEFAULT_NAMESPACE, type Locale, type Namespace } from "./config";
import { normalizeLocale } from "./normalize";

/**
 * `useT(ns?)` — thin convenience wrapper over react-i18next's `useTranslation`.
 *
 * Returns the bound `t` function for the given namespace (defaults to
 * `'common'`). When the dictionary tree is fully typed (T7), this hook will
 * automatically benefit from the per-namespace key autocompletion.
 */
export function useT(ns: Namespace = DEFAULT_NAMESPACE) {
  return useTranslation(ns);
}

export interface UseLocaleResult {
  /** Currently active, normalized locale. */
  locale: Locale;
  /**
   * Switch to a new locale. Accepts any string (`'zh'`, `'zh-CN'`, ...) and
   * normalizes internally. No-ops if already on the target locale.
   *
   * The Provider's `languageChanged` listener handles `<html lang>` and
   * persistence; this function intentionally only calls
   * `i18n.changeLanguage`. Toast/UX side effects (per architecture §E) are
   * the caller's responsibility — usually wired in the LocaleSwitcher.
   */
  setLocale: (next: string) => Promise<void>;
}

/**
 * Read the current locale and produce a typed setter. Components call this
 * from event handlers; nothing here runs during SSR render.
 */
export function useLocale(): UseLocaleResult {
  const { i18n } = useTranslation();
  const locale = normalizeLocale(i18n.language);

  const setLocale = useCallback(
    async (next: string) => {
      const normalized = normalizeLocale(next);
      if (normalized === normalizeLocale(i18n.language)) return;
      await i18n.changeLanguage(normalized);
    },
    [i18n],
  );

  return { locale, setLocale };
}
