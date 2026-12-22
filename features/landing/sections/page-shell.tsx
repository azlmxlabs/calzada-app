import type { ReactNode } from "react";

import { ThemeToggle } from "../theme/theme-toggle";

/**
 * The shell of the page: the top bar, the main region and the footer.
 *
 * The landmarks are real, so that a person who navigates with a screen reader can
 * jump between them, and the link that skips to the content lets a keyboard user go
 * straight to it (FR-013).
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>

      <header className="border-b border-border bg-card">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <span className="inline-flex items-center gap-2 text-body font-semibold">
            <span aria-hidden="true" className="size-6 rounded-md bg-primary" />
            Calzada App
          </span>
          <ThemeToggle />
        </div>
      </header>

      <main id="contenido" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-card" data-print="hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-body-small text-foreground-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Calzada App</p>
          <p>Hecho en México</p>
        </div>
      </footer>
    </div>
  );
}
