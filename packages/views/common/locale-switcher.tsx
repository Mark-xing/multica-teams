"use client";

/**
 * LocaleSwitcher — switches the active app locale via `useLocale()` and
 * surfaces a toast confirmation. Lives in `packages/views/common` so both
 * the workspace sidebar (app-sidebar.tsx) and the public Landing header
 * can reuse the same primitive.
 *
 * Behaviour
 * ---------
 * - Renders a `DropdownMenu` (not a Toggle) so PRD §4 leaves room for
 *   future locales without restructuring the trigger.
 * - The trigger is icon + short code: `EN` / `中`. Selectable options use
 *   each language's native self-name (`English`, `简体中文`).
 * - The currently-active locale is marked with a leading checkmark (`✓`).
 * - Switching is a no-op if the user picks the active locale (the
 *   underlying `setLocale` short-circuits inside core/i18n/hooks.ts), so
 *   we only toast on an actual change.
 * - The component never navigates and never touches route state; the
 *   I18nProvider's `languageChanged` listener handles `<html lang>` and
 *   cookie/localStorage persistence.
 *
 * Variants
 * --------
 * - `inline` (default): standalone trigger button. Used in the Landing
 *   header next to the Sign-in button.
 * - `menu-item`: renders as a `<DropdownMenuSub>` so it nests cleanly
 *   inside the workspace sidebar's existing user-menu DropdownMenu —
 *   browsers (and Radix) reject `<DropdownMenu>` nested inside another
 *   `<DropdownMenuContent>`, so a Sub is the only correct nesting.
 *
 * The component is `"use client"` because `useLocale()` reads from
 * react-i18next which only initialises on the client tree.
 */

import { Check, Globe } from "lucide-react";
import { toast } from "sonner";

import { useLocale, useT } from "@multica/core/i18n";
import type { Locale } from "@multica/core/i18n";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@multica/ui/components/ui/dropdown-menu";
import { cn } from "@multica/ui/lib/utils";

/**
 * Stable list of selectable locales. Keep in sync with
 * `SUPPORTED_LOCALES` in `packages/core/i18n/config.ts` — order here
 * controls the order in the dropdown.
 */
const LOCALE_OPTIONS: ReadonlyArray<{
  value: Locale;
  /** Key under `nav.localeSwitcher` to look up the native self-name. */
  labelKey: "english" | "chinese";
  /** Key under `nav.localeSwitcher` for the trigger short code. */
  shortKey: "shortEn" | "shortZh";
}> = [
  { value: "en", labelKey: "english", shortKey: "shortEn" },
  { value: "zh-CN", labelKey: "chinese", shortKey: "shortZh" },
];

export type LocaleSwitcherVariant = "inline" | "menu-item";

export interface LocaleSwitcherProps {
  /**
   * - `inline` (default) — standalone button + popover. Use anywhere
   *   that's NOT already inside another DropdownMenuContent.
   * - `menu-item` — renders as a nested `DropdownMenuSub` so it can be
   *   dropped inside another DropdownMenuContent (sidebar user menu).
   */
  variant?: LocaleSwitcherVariant;
  /** Additional classes for the inline trigger button. Ignored in menu-item mode. */
  className?: string;
  /**
   * Visual scheme for the inline trigger. `dark` matches the landing
   * header on the dark hero; `light` matches the white-bg header used
   * on inner landing pages (about / changelog). Ignored in menu-item mode.
   */
  triggerVariant?: "dark" | "light" | "ghost";
}

/**
 * Resolve the trigger short code (`EN` / `中`) for the current locale.
 */
function shortCodeFor(locale: Locale): "shortEn" | "shortZh" {
  return locale === "zh-CN" ? "shortZh" : "shortEn";
}

export function LocaleSwitcher({
  variant = "inline",
  className,
  triggerVariant = "ghost",
}: LocaleSwitcherProps = {}) {
  const { locale, setLocale } = useLocale();
  const { t } = useT("nav");

  const handleSelect = async (next: Locale): Promise<void> => {
    if (next === locale) return;
    await setLocale(next);
    // Read the post-change string from the *new* locale by using the i18n
    // key directly — react-i18next propagates `languageChanged` synchronously
    // to all bound components, but the toast is fired from this handler so
    // we use the same `t` reference. The fixed string is fine: by the time
    // sonner renders, the dictionary has already swapped.
    toast.success(t("localeSwitcher.changed"));
  };

  // ----- Sub-menu variant (nested inside another DropdownMenu) -----
  if (variant === "menu-item") {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <Globe className="h-3.5 w-3.5" />
          <span className="flex-1">{t("localeSwitcher.label")}</span>
          <span className="text-xs text-muted-foreground">
            {t(`localeSwitcher.${shortCodeFor(locale)}`)}
          </span>
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          {LOCALE_OPTIONS.map((opt) => (
            <DropdownMenuItem
              key={opt.value}
              onClick={() => {
                void handleSelect(opt.value);
              }}
            >
              <span className="flex-1">
                {t(`localeSwitcher.${opt.labelKey}`)}
              </span>
              {opt.value === locale && (
                <Check className="h-3.5 w-3.5 text-primary" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  // ----- Inline variant (standalone trigger) -----
  const triggerClass = cn(
    "inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    triggerVariant === "dark" &&
      "text-white/80 hover:text-white hover:bg-white/10",
    triggerVariant === "light" &&
      "text-[#0a0d12]/70 hover:text-[#0a0d12] hover:bg-[#0a0d12]/5",
    triggerVariant === "ghost" &&
      "text-muted-foreground hover:text-foreground hover:bg-accent",
    className,
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label={t("localeSwitcher.label")}
            className={triggerClass}
          >
            <Globe className="size-3.5" />
            <span>{t(`localeSwitcher.${shortCodeFor(locale)}`)}</span>
          </button>
        }
      />
      <DropdownMenuContent align="end" sideOffset={6} className="min-w-[10rem]">
        {LOCALE_OPTIONS.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            onClick={() => {
              void handleSelect(opt.value);
            }}
          >
            <span className="flex-1">{t(`localeSwitcher.${opt.labelKey}`)}</span>
            {opt.value === locale && (
              <Check className="h-3.5 w-3.5 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default LocaleSwitcher;
