import type { ClosingContent } from "../content";
import { ActionButton } from "../actions/action-button";

/**
 * The closing section of the page.
 *
 * It carries the two actions again, in the same place and with the same appearance as
 * the header, so that the visitor finds the next step at the end of the page (US3).
 */
export function ClosingSection({ closing }: { closing: ClosingContent }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-elevation-sm sm:p-8">
        <h2 className="text-heading-2 text-card-foreground">Organiza tu privada desde hoy</h2>
        <p className="max-w-[72ch] text-body text-muted-foreground">{closing.statement}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ActionButton action={closing.primaryAction} />
          <ActionButton action={closing.secondaryAction} />
        </div>
      </div>
    </section>
  );
}
