import { Card, CardDescription, CardList, CardTitle } from "@/components/ui/card";

import type { FeatureGroup } from "../content";

/**
 * The card of one group of the product.
 *
 * The icons are decorative: they never carry meaning on their own, so they are hidden
 * from the screen readers and every feature is stated in words.
 */
export function FeatureGroupCard({ group }: { group: FeatureGroup }) {
  return (
    <Card>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-md bg-accent">
          {group.id === "administrator" && <ShieldIcon />}
          {group.id === "committee" && <PeopleIcon />}
          {group.id === "resident" && <HomeIcon />}
        </span>
        <CardTitle>{group.title}</CardTitle>
      </div>

      <CardDescription>{group.description}</CardDescription>

      <CardList>
        {group.features.map((feature) => {
          const Icon = feature.icon;
          return (
            <li key={feature.title} className="flex flex-col gap-1">
              <span className="flex items-center gap-2 text-body-small font-semibold text-card-foreground">
                <Icon aria-hidden="true" className="size-4 text-primary" />
                {feature.title}
              </span>
              <span className="text-body-small text-muted-foreground">{feature.description}</span>
            </li>
          );
        })}
      </CardList>
    </Card>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 text-primary" aria-hidden="true" fill="none">
      <path
        d="M12 3l7 3v5c0 4.5-3 8.3-7 9.5C8 19.3 5 15.5 5 11V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 text-primary" aria-hidden="true" fill="none">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11c2.2.4 3.5 1.9 3.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 text-primary" aria-hidden="true" fill="none">
      <path
        d="M4 10.5L12 4l8 6.5V20H4v-9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
