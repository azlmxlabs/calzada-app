import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { Action } from "../content";

/**
 * The action of the page: the registration and the sign-in.
 *
 * While the screens they point to do not exist, the action is a real button that can
 * be pressed with the keyboard and that leads nowhere, asks for nothing and changes
 * nothing (FR-023). When those screens exist, the href carries the route and the
 * action becomes a link.
 *
 * This is the one place where the two actions are rendered, so that they look the
 * same in the header and in the closing block (FR-006).
 */
export function ActionButton({ action, className }: { action: Action; className?: string }) {
  if (action.href) {
    return (
      <a
        href={action.href}
        className={cn(buttonVariants({ variant: action.kind }), className)}
        data-testid="action-button"
      >
        {action.label}
      </a>
    );
  }

  return (
    <Button
      variant={action.kind === "primary" ? "primary" : "secondary"}
      className={className}
      data-testid="action-button"
    >
      {action.label}
    </Button>
  );
}
