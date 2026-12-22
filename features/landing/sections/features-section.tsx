import type { FeatureGroup, PromiseContent } from "../content";
import { FeatureGroupCard } from "./feature-group-card";
import { PromiseBlock } from "./promise-block";

/**
 * The section of the features.
 *
 * The features are curated and grouped by the three groups the product serves, and the
 * two promises of the page are stated as text (US2).
 */
export function FeaturesSection({
  groups,
  promise
}: {
  groups: FeatureGroup[];
  promise: PromiseContent;
}) {
  return (
    <section className="border-y border-border bg-surface-muted" id="funciones">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-heading-2 text-foreground">Lo que el producto ofrece</h2>
          <p className="max-w-[72ch] text-body text-foreground-muted">
            Una plataforma y tres grupos. Cada persona ve solo lo que le corresponde.
          </p>
        </div>

        <PromiseBlock promise={promise} />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {groups.map((group) => (
            <FeatureGroupCard key={group.id} group={group} />
          ))}
        </div>

        <p className="mt-8 text-center text-body-small text-foreground-muted">
          Cada función que aparece aquí es una capacidad real de Calzada App.
        </p>
      </div>
    </section>
  );
}
