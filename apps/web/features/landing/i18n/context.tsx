"use client";

/**
 * Compatibility shim: the original landing area used a self-rolled
 * LocaleProvider with a `t` object you could access via dot-paths
 * (e.g. `t.header.github`, `t.faq.items.map(...)`).
 *
 * After Task #8 (Landing migration to react-i18next) this shim translates
 * the legacy API to the new core i18n stack:
 *
 * - `useLocale()` now reads from react-i18next's `useTranslation('landing')`
 *   and returns the full `landing` resource bundle as `t`, so existing
 *   components keep working without source changes.
 * - `setLocale()` delegates to core's `useLocale()` so the cookie/html-lang/
 *   storage side-effects are handled by the central Provider listener.
 * - `<LocaleProvider>` is now a no-op pass-through; the real provider lives
 *   in `apps/web/components/web-providers.tsx` (`<I18nProvider>`).
 *
 * Once all 9 landing components migrate to `useT('landing')` directly, this
 * file (and the `apps/web/features/landing/i18n/{en,zh,types}.ts`) can be
 * deleted entirely.
 */

import { useTranslation } from "react-i18next";
import { useLocale as useCoreLocale } from "@multica/core/i18n";
import type { LandingDict, Locale } from "./types";

export function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
  initialLocale?: Locale; // accepted for backward compat, ignored
}) {
  // The real Provider sits at apps/web/app/layout.tsx ➜ WebProviders ➜
  // I18nProvider. This wrapper exists only because legacy callers still
  // import it; it must NOT create another React context that would shadow
  // the upstream one.
  return <>{children}</>;
}

type LegacyLocaleResult = {
  locale: Locale;
  t: LandingDict;
  setLocale: (locale: Locale) => void;
};

export function useLocale(): LegacyLocaleResult {
  // `useTranslation('landing')` initialises the bundle on first read and
  // re-renders on `languageChanged`, so dot-path access stays in sync.
  const { i18n } = useTranslation("landing");
  const { setLocale: coreSetLocale } = useCoreLocale();

  // Map core's canonical locale ('en' | 'zh-CN') back to the legacy
  // `Locale` ('en' | 'zh') the landing components were written against.
  // Core's `normalizeLocale` already collapsed `zh*` to `zh-CN` upstream.
  const coreLocale = i18n.language;
  const legacyLocale: Locale = coreLocale.toLowerCase().startsWith("zh") ? "zh" : "en";

  // Pull the entire `landing` namespace as a plain object so callers can
  // do `t.header.github` / `t.faq.items.map(...)` exactly like before.
  const bundle =
    (i18n.getResourceBundle(coreLocale, "landing") as LandingDict | undefined) ??
    // Fallback path: bundle missing on first render — return an empty
    // shape so destructuring doesn't blow up; a re-render will follow as
    // soon as `languageChanged` fires.
    ({} as LandingDict);

  const setLocale = (next: Locale) => {
    void coreSetLocale(next === "zh" ? "zh-CN" : "en");
  };

  return { locale: legacyLocale, t: bundle, setLocale };
}
