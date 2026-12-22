import type { PromiseContent } from "../content";

/**
 * The promise of the page.
 *
 * It is written as text and never carried by an icon alone, because a promise that
 * only lives in a colour is not a promise (FR-005 and FR-020).
 */
export function PromiseBlock({ promise }: { promise: PromiseContent }) {
  return (
    <div className="mt-8 grid gap-4 rounded-lg border border-border bg-accent p-4 sm:grid-cols-2 sm:p-6">
      <p className="flex items-start gap-3 text-body text-accent-foreground">
        <svg viewBox="0 0 24 24" className="mt-1 size-5 shrink-0" aria-hidden="true" fill="none">
          <path
            d="M12 3l7 3v5c0 4.5-3 8.3-7 9.5C8 19.3 5 15.5 5 11V6l7-3z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        {promise.isolation}
      </p>
      <p className="text-body text-accent-foreground">{promise.moreThanShown}</p>
    </div>
  );
}
