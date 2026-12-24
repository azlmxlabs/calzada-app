import type { LabelHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * The label of the design system.
 *
 * The marker of a required field is a symbol and not only a colour, so that it is
 * said in words too (the accessibility rules of DESIGN.md).
 */
export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Marks the field as one that has to be filled in. */
  required?: boolean;
}

export function Label({ className, required, children, ...props }: LabelProps) {
  return (
    <label className={cn("text-body-small font-medium text-foreground", className)} {...props}>
      {children}
      {required ? (
        <span className="text-destructive" aria-hidden="true">
          {" *"}
        </span>
      ) : null}
    </label>
  );
}
