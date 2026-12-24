import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * The checkbox of the design system.
 *
 * It is the native one, so that the keyboard, the screen reader and the form work
 * without anything of ours in between. The states are the ones that DESIGN.md
 * declares: the default, the hover, the visible focus, the checked, the
 * indeterminate and the disabled.
 */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** The state of the box when the value of the form does not decide. */
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, indeterminate, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type="checkbox"
      aria-checked={indeterminate ? "mixed" : undefined}
      className={cn(
        "size-6 shrink-0 cursor-pointer rounded-sm border border-input accent-primary transition-colors duration-fast ease-standard hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
});
