/**
 * The theme the visitor chose.
 *
 * It lives in the browser of the visitor, it is not personal data and it never leaves
 * the device. It is the ThemePreference of the content model.
 */
export const ThemePreference = {
  key: "calzada-theme",
  themes: ["light", "dark"] as const
} as const;

export type ThemeName = (typeof ThemePreference.themes)[number];

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === "string" && (ThemePreference.themes as readonly string[]).includes(value);
}

export function readStoredTheme(): ThemeName | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const stored = window.localStorage.getItem(ThemePreference.key);
    return isThemeName(stored) ? stored : null;
  } catch {
    // A browser that blocks the storage must not break the page: the theme falls back
    // to the preference of the operating system.
    return null;
  }
}

export function writeStoredTheme(theme: ThemeName) {
  try {
    window.localStorage.setItem(ThemePreference.key, theme);
  } catch {
    // The choice is kept for this visit only when the browser blocks the storage.
  }
}
