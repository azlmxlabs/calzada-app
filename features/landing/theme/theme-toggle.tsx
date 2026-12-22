"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";

import { isThemeName, writeStoredTheme, type ThemeName } from "./theme-preference";

/**
 * The switch of the theme.
 *
 * The button states the action it performs, so it says "Tema oscuro" when the page is
 * in the light theme and "Tema claro" when the page is in the dark one. It is operable
 * with the keyboard, and the choice is remembered in the browser (FR-021 and FR-022).
 *
 * The theme lives in the document, so it is read with useSyncExternalStore and not with
 * an effect: the state of the button is always the state of the page.
 */
const THEME_EVENT = "calzada-theme-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_EVENT, onStoreChange);
}

function getSnapshot(): ThemeName {
  const current = document.documentElement.getAttribute("data-theme");
  return isThemeName(current) ? current : "light";
}

function getServerSnapshot(): ThemeName {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    const next: ThemeName = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    writeStoredTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, [theme]);

  const label = theme === "dark" ? "Tema claro" : "Tema oscuro";

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-md border border-border bg-card px-3 text-body-small text-foreground transition-colors duration-fast ease-standard hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      aria-label={label}
      data-testid="theme-toggle"
    >
      {theme === "dark" ? (
        <Moon aria-hidden="true" className="size-4" />
      ) : (
        <Sun aria-hidden="true" className="size-4" />
      )}
      <span>{label}</span>
    </button>
  );
}
