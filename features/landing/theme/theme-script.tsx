import { ThemePreference } from "./theme-preference";

/**
 * The script that applies the theme before the first paint.
 *
 * It runs in the document, before the browser paints, so that the page never shows the
 * wrong theme. It reads the choice the visitor made and falls back to the preference of
 * the operating system when there is no choice (FR-021 and FR-022).
 *
 * The accepted values and the key are the ThemePreference of the content model.
 */
const script = `(function () {
  try {
    var stored = window.localStorage.getItem(${JSON.stringify(ThemePreference.key)});
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
