import type { Metadata } from "next";

import { Card } from "@/components/ui/card";
import { PageShell } from "@/features/landing/sections/page-shell";
import { registrationContent } from "@/features/registration/content";
import { RegistrationForm } from "@/features/registration/form/registration-form";
import { RegistrationIntro } from "@/features/registration/sections/registration-intro";

/**
 * The public registration page.
 *
 * It opens without an account and it states, before any field is filled in, what
 * the person is about to do (FR-001, FR-002). The page says plainly that the
 * browser needs JavaScript, because the submission has a single path and that path
 * is the one of the form (FR-027).
 */
export const metadata: Metadata = {
  title: registrationContent.meta.title,
  description: registrationContent.meta.description
};

export default function RegistrationPage() {
  return (
    <PageShell>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10 sm:px-6">
        <RegistrationIntro />

        <noscript>
          <p
            className="rounded-lg border border-border bg-card p-4 text-body-small text-foreground"
            data-testid="javascript-notice"
          >
            {registrationContent.javascriptNotice}
          </p>
        </noscript>

        <Card>
          <RegistrationForm />
        </Card>
      </div>
    </PageShell>
  );
}
