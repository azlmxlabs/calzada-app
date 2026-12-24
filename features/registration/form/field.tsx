import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * The field of the form: its label, its help and its error.
 *
 * The help and the error are tied to the field with the identifiers they need, so
 * that the technology that assists the person reads them with the field and not
 * apart from it (the accessibility rules of DESIGN.md).
 */
export interface FieldProps {
  /** The identifier of the field. */
  id: string;
  /** The label of the field. */
  label: string;
  /** The help of the field, under the label. */
  help?: string;
  /** The message of the error, when the value is not valid. */
  error?: string;
  /** Whether the field has to be filled in. */
  required?: boolean;
  /** The control of the field. */
  children: ReactNode;
}

export function Field({ id, label, help, error, required, children }: FieldProps) {
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const own = [helpId, errorId].filter(Boolean).join(" ");

  // The control carries the description of the field, so that the help and the
  // error travel with it and never with the field alone.
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, {
        "aria-describedby": [
          own,
          (children.props as { "aria-describedby"?: string })["aria-describedby"]
        ]
          .filter(Boolean)
          .join(" ")
      })
    : children;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {control}
      {help ? (
        <p id={helpId} className="text-caption text-foreground-subtle">
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className={cn("text-caption text-destructive")}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
