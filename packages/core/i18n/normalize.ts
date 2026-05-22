import { DEFAULT_LOCALE, type Locale } from "./config";

/**
 * Normalize an arbitrary input string into one of the SUPPORTED_LOCALES.
 *
 * Rules (per architecture R7):
 *   - null / undefined / empty            → DEFAULT_LOCALE ('en')
 *   - 'zh' | 'zh-CN' | 'zh-TW' | 'zh-HK' | 'zh-SG' | any 'zh-*' → 'zh-CN'
 *   - 'en' | 'en-US' | 'en-GB' | any 'en-*' → 'en'
 *   - anything else                       → DEFAULT_LOCALE ('en')
 *
 * This function is the SINGLE entry point that converts external/legacy
 * locale values (cookies written by Landing, navigator.language, storage)
 * into the closed locale set used internally.
 */
export function normalizeLocale(raw: string | null | undefined): Locale {
  if (!raw) return DEFAULT_LOCALE;

  const lower = String(raw).toLowerCase().trim();
  if (!lower) return DEFAULT_LOCALE;

  // Chinese family — including legacy bare 'zh' written by old Landing cookie.
  if (lower === "zh" || lower.startsWith("zh-") || lower.startsWith("zh_")) {
    return "zh-CN";
  }

  // English family.
  if (lower === "en" || lower.startsWith("en-") || lower.startsWith("en_")) {
    return "en";
  }

  return DEFAULT_LOCALE;
}
