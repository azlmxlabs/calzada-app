"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { registrationContent } from "@/features/registration/content";

/**
 * The notice of privacy of the registration.
 *
 * The brief notice is next to the form, with the checkbox that accepts it, and the
 * complete notice opens in a dialog that the person can close and return from
 * without losing what they had typed (FR-014).
 *
 * The text of the complete notice is provisional: the company writes the legal
 * text and it replaces this one in the content module.
 */
export interface PrivacyNoticeProps {
  /** The name of the private development, so that the notice names it. */
  privateDevelopmentName?: string;
  /** Whether the person accepted the notice. */
  accepted: boolean;
  /** What happens when the person accepts or unaccepts the notice. */
  onAcceptedChange: (accepted: boolean) => void;
  /** The message of the error, when the notice was not accepted. */
  error?: string;
}

export function PrivacyNotice({
  privateDevelopmentName,
  accepted,
  onAcceptedChange,
  error
}: PrivacyNoticeProps) {
  const [open, setOpen] = useState(false);
  const completeText = registrationContent.privacy.complete.replace(
    "{{name}}",
    privateDevelopmentName?.trim() || "que registraste"
  );

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <p className="text-body-small text-muted-foreground">{registrationContent.privacy.brief}</p>

      <div className="flex items-start gap-2">
        <Checkbox
          id="privacyAccepted"
          checked={accepted}
          onChange={(event) => onAcceptedChange(event.target.checked)}
          aria-describedby={error ? "privacyAccepted-error" : undefined}
        />
        <div className="flex flex-col gap-1">
          <Label htmlFor="privacyAccepted">{registrationContent.privacy.acceptanceLabel}</Label>
          {error ? (
            <p id="privacyAccepted-error" role="alert" className="text-caption text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Button
          type="button"
          variant="ghost"
          className="px-0"
          onClick={() => setOpen(true)}
          data-testid="privacy-notice-button"
        >
          {registrationContent.privacy.completeLabel}
        </Button>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={registrationContent.privacy.dialogTitle}
      >
        <p className="text-body-small text-muted-foreground">{completeText}</p>
        <div>
          <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
            {registrationContent.privacy.closeLabel}
          </Button>
        </div>
      </Dialog>
    </section>
  );
}
