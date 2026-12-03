"use client";

import { useEffect } from "react";
import { coerceTheme, THEME_STORAGE_KEY, type ThemeName } from "@/components/theme";

/**
 * Global "d" shortcut to flip light/dark (ADR-097).
 * Mounted once in SiteShell. Syncs every ThemeToggle instance through the
 * same `storage` event path they already listen to, so there is one source of truth.
 */
export default function ThemeShortcut() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "d") return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      const current = coerceTheme(document.documentElement.dataset.theme);
      const next: ThemeName = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // private mode / blocked storage
      }
      window.dispatchEvent(new StorageEvent("storage", { key: THEME_STORAGE_KEY, newValue: next }));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
