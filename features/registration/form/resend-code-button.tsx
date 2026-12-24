"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { resendCode } from "@/features/registration/actions/resend-code";
import { registrationContent } from "@/features/registration/content";

/**
 * The button that asks for the code again.
 *
 * The person asks for a new code when the one they received did not arrive or
 * already expired. The address of the attempt comes from the signed cookie, so the
 * person types nothing again, and the answer never says whether the address
 * belongs to a person of the platform (FR-008, FR-025).
 */
export function ResendCodeButton() {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onClick() {
    setPending(true);
    setMessage(null);

    const result = await resendCode();

    setMessage(result.ok ? registrationContent.messages.resendSent : result.error.message);
    setPending(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="secondary"
        onClick={onClick}
        disabled={pending}
        data-testid="resend-code"
      >
        {pending
          ? registrationContent.confirmation.resending
          : registrationContent.confirmation.resendLabel}
      </Button>

      {message ? (
        <p
          role="status"
          className="text-body-small text-muted-foreground"
          data-testid="resend-code-message"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
