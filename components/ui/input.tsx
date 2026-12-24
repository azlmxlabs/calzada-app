import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * The input of the design system.
 *
 * The states are the ones that DESIGN.md declares: the default, the hover, the
 * visible focus, the filled, the invalid, the disabled and the read-only. Every
 * class here is a token, so a colour never reaches the component.
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** The message of the field, shown when the value is not valid. */
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, type = "text", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(
        "flex min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-body text-foreground transition-colors duration-fast ease-standard placeholder:text-foreground-subtle hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 read-only:bg-muted aria-[invalid=true]:border-destructive",
        className
      )}
      {...props}
    />
  );
});
