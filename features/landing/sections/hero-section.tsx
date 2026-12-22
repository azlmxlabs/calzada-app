import type { ClipContent, HeaderContent, PromiseContent } from "../content";
import { ActionButton } from "../actions/action-button";
import { HeaderClip } from "../video/header-clip";

/**
 * The first section of the page.
 *
 * It carries the headline, the supporting text and the two actions, so that the
 * visitor understands the product before scrolling (US1).
 */
export function HeroSection({
  header,
  clip,
  promise
}: {
  header: HeaderContent;
  clip: ClipContent;
  promise: PromiseContent;
}) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <p className="text-body text-foreground-muted">
            La plataforma para administrar privadas y edificios departamentales en México
          </p>
          <h1 className="text-display text-foreground">{header.headline}</h1>
          <p className="max-w-[72ch] text-body text-foreground-muted">{header.supportingText}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ActionButton action={header.primaryAction} />
            <ActionButton action={header.secondaryAction} />
          </div>
        </div>

        <HeaderClip clip={clip} />
      </div>

      <p className="mt-10 text-body-small text-foreground-muted">{promise.isolation}</p>
    </section>
  );
}
