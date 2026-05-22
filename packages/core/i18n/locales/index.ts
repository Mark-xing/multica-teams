/**
 * Aggregated resources tree consumed by `createI18nInstance`.
 *
 * Shape: `{ [locale]: { [namespace]: dict } }`. T7-T17 populate the
 * per-namespace files; this aggregator stays unchanged.
 */

import en from "./en";
import zhCN from "./zh-CN";

export const resources = {
  en,
  "zh-CN": zhCN,
} as const;

export type Resources = typeof resources;

export default resources;
