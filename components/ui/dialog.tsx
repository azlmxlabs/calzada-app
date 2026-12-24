"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The dialog of the design system.
 *
 * It is the native element of the browser, so that the trap of the focus, the key
 * of escape and the return of the focus to the element that opened it are the ones
 * of the browser and not of our code. The states are the ones that DESIGN.md
 * declares: the opening, the open, the trap of the focus and the closing.
 */
export interface DialogProps {
  /** Whether the dialog is open. */
  open: boolean;
  /** What happens when the person closes it. */
  onClose: () => void;
  /** The title of the dialog, the one that names it for the technology that assists. */
  title: string;
  /** The text of the dialog. */
  children?: ReactNode;
  /** The class of the panel. */
  className?: string;
}

export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  const panel = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = panel.current;

    if (!element) {
      return;
    }

    if (open && !element.open) {
      if (typeof element.showModal === "function") {
        element.showModal();
      } else {
        // The browser does not know the dialog: the attribute opens it anyway, so
        // that the dialog is never a dead element.
        element.setAttribute("open", "");
      }
    }

    if (!open && element.open) {
      if (typeof element.close === "function") {
        element.close();
      } else {
        element.removeAttribute("open");
      }
    }
  }, [open]);

  return (
    <dialog
      ref={panel}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={onClose}
      className={cn(
        "m-auto w-full max-w-lg rounded-lg border border-border bg-card p-6 text-card-foreground shadow-elevation-lg backdrop:bg-foreground/40",
        className
      )}
    >
      <h2 id={titleId} className="text-heading-3 text-card-foreground">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </dialog>
  );
}
