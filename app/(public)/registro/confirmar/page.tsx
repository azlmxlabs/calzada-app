import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";

import { Card } from "@/components/ui/card";
import { PageShell } from "@/features/landing/sections/page-shell";
import { createSupabaseRegistrationStore } from "@/features/registration/actions/registration-store";
import { registrationContent } from "@/features/registration/content";
import { ConfirmationForm } from "@/features/registration/form/confirmation-form";
import { ResendCodeButton } from "@/features/registration/form/resend-code-button";
import { isAttemptExpired } from "@/lib/auth/code";
import { hashForCounter } from "@/lib/auth/rate-limit";
import { readAttemptCookie, type CookieStore } from "@/lib/auth/session";
import { getServerEnvironment } from "@/lib/config";
import { createRequestClient } from "@/lib/db/client";
import { createServiceClient } from "@/lib/db/service";
import { normalizeEmail } from "@/lib/validation/registration";

/**
 * The confirmation screen.
 *
 * It states that the email has to be confirmed before signing in and it offers the
 * way back to the home, without the address of the attempt ever travelling in the
 * address of the page (FR-025).
 */
export const metadata: Metadata = {
  title: `${registrationContent.confirmation.title} | Calzada App`,
  description: registrationContent.confirmation.message
};

/**
 * The page reads the cookies and the session, so it is answered for every request
 * and never cached.
 */
export const dynamic = "force-dynamic";

/** The state of the pending attempt of this browser. */
type AttemptState = "live" | "expired" | "missing";

/**
 * The cookies of the request, with the shape that the session module expects.
 */
function cookieStoreOf(store: {
  get(name: string): { value: string } | undefined;
  set(name: string, value: string, options: Record<string, unknown>): void;
  delete(name: string): void;
}): CookieStore {
  return store;
}

/**
 * The state of the pending attempt. It never says which address it is, and it
 * never says whether that address belongs to a person of the platform.
 */
async function attemptState(): Promise<AttemptState> {
  try {
    const environment = getServerEnvironment();
    const store = cookieStoreOf(await cookies());
    const email = readAttemptCookie(store, environment.PASSWORD_CIPHER_KEY);

    if (!email) {
      return "missing";
    }

    const hash = hashForCounter(normalizeEmail(email), environment.PASSWORD_CIPHER_KEY);
    const store2 = createSupabaseRegistrationStore(createServiceClient());
    const attempt = await store2.findAttemptByEmail(hash);

    if (!attempt) {
      return "missing";
    }

    return isAttemptExpired(attempt.expiresAt) ? "expired" : "live";
  } catch {
    return "missing";
  }
}

/**
 * Whether the person is signed in. When it is, the registration already finished.
 */
async function isSignedIn(): Promise<boolean> {
  try {
    const client = await createRequestClient();
    const { data } = await client.auth.getUser();

    return data.user !== null;
  } catch {
    return false;
  }
}

export default async function ConfirmationPage() {
  const [state, signedIn] = await Promise.all([attemptState(), isSignedIn()]);
  const live = state === "live" && !signedIn;

  return (
    <PageShell>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10 sm:px-6">
        <section className="flex flex-col gap-2">
          <h1 className="text-heading-1 text-foreground">
            {registrationContent.confirmation.title}
          </h1>
          <p className="text-body text-muted-foreground">
            {signedIn
              ? registrationContent.messages.success
              : registrationContent.confirmation.message}
          </p>
        </section>

        {live ? (
          <Card>
            <ConfirmationForm />
            <ResendCodeButton />
          </Card>
        ) : signedIn ? null : (
          <Card>
            <p className="text-body-small text-foreground" role="status">
              {state === "expired"
                ? registrationContent.messages.attemptExpired
                : registrationContent.messages.attemptNotFound}
            </p>
            <div>
              <Link
                href="/registro"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-card px-6 text-body font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                data-testid="confirmation-back-to-form"
              >
                {registrationContent.confirmation.backToFormLabel}
              </Link>
            </div>
          </Card>
        )}

        <div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-card px-6 text-body font-medium text-foreground transition-colors duration-fast ease-standard hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            data-testid="confirmation-home"
          >
            {registrationContent.confirmation.homeLabel}
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
