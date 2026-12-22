import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * The separator of the design system: a divider that carries no meaning by itself.
 */
export function Separator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="presentation" className={cn("h-px w-full bg-border", className)} {...props} />;
}
