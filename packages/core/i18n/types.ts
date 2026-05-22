/**
 * Shared i18n types.
 *
 * Resources/Namespace/TFunction are intentionally lightweight here: until the
 * full dictionary tree lands (T7-T17) we keep the typings string-permissive.
 * Once locales/en/index.ts becomes the authoritative source, this file will
 * import its inferred type and tighten the `Resources` shape — without
 * changing any public symbol from this module.
 */

import type { Locale, Namespace } from "./config";

export type { Locale, Namespace };

/**
 * Placeholder resources shape. Replaced in T7 by:
 *   import type enResources from "./locales/en";
 *   export type Resources = typeof enResources;
 *
 * Keeping it as a permissive map keeps Phase 1 self-contained: T1-T6 must not
 * depend on dictionary files that are scheduled for Phase 2.
 */
export type Resources = Record<Namespace, Record<string, unknown>>;

/**
 * Environment marker. 'web' uses cookie persistence; 'desktop' uses
 * StorageAdapter. The kernel never branches on more than these two values.
 */
export type I18nEnv = "web" | "desktop";

/**
 * Subset of StorageAdapter the i18n module touches. Re-declared locally so
 * server.ts (no React, no platform deps) doesn't pull in the platform module.
 * Compatible by structural typing with `@multica/core/types/storage`.
 */
export interface I18nStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
