"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { confirmRegistration } from "@/features/registration/actions/confirm-registration";
import { registrationContent } from "@/features/registration/content";
import { Field } from "./field";

/**
 * The form of the confirmation: the six digits of the code.
 *
 * The address of the attempt comes from the signed cookie, so the person does not
 * have to type it again and it never travels in the address of the page (FR-025).
 */
export function ConfirmationForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);

    const result = await confirmRegistration({ code });

    if (!result.ok) {
      setMessage(result.error.message);
      setPending(false);
      return;
    }

    setDone(true);
    setPending(false);
    router.refresh();
  }

  if (done) {
    return (
      <div
        className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4"
        role="status"
        data-testid="confirmation-success"
      >
        <p className="text-body text-foreground">{registrationContent.messages.success}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
      data-testid="confirmation-form"
    >
      <Field
        id="code"
        label={registrationContent.confirmation.codeLabel}
        error={message ?? undefined}
        required
      >
        <Input
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
          invalid={Boolean(message)}
          data-testid="confirmation-code"
        />
      </Field>

      <div>
        <Button type="submit" disabled={pending} data-testid="confirmation-submit">
          {pending
            ? registrationContent.confirmation.sending
            : registrationContent.confirmation.submit}
        </Button>
      </div>
    </form>
  );
}
