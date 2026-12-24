"use server";

import { cookies, headers } from "next/headers";

import {
  createSupabaseRegistrationStore,
  type RegistrationContext
} from "@/features/registration/actions/registration-store";
import { registrationContent } from "@/features/registration/content";
import { getServerEnvironment } from "@/lib/config";
import {
  attemptExpiresAt,
  codeExpiresAt,
  generateVerificationCode,
  hashVerificationCode,
  isAttemptExpired
} from "@/lib/auth/code";
import { checkAttemptLimits, hashForCounter, readOriginAddress } from "@/lib/auth/rate-limit";
import { readAttemptCookie, setAttemptCookie, type CookieStore } from "@/lib/auth/session";
import { createServiceClient } from "@/lib/db/service";
import { createResendProvider } from "@/lib/email/provider";
import { buildConfirmationEmail } from "@/lib/email/templates";
import { normalizeEmail } from "@/lib/validation/registration";

/**
 * The action that sends the code again.
 *
 * The person asks for a new code when the one they received did not arrive or
 * already expired. The address of the attempt comes from the signed cookie, so
 * that the person types nothing again and the address never travels in the
 * address of the page (FR-025).
 *
 * The answer never says whether the address belongs to a person of the platform:
 * the only thing it says is whether there is a pending attempt for the browser
 * that asks, and that attempt only exists when the browser itself started the
 * registration (FR-007).
 */
export type ResendCodeErrorCode = "attempt_not_found" | "too_many_attempts" | "email_not_sent";

export interface ResendCodeError {
  code: ResendCodeErrorCode;
  message: string;
}

export type ResendCodeResult = { ok: true } | { ok: false; error: ResendCodeError };

/**
 * The action with the collaborators it needs, so that the rules of the flow can be
 * checked without a database and without a provider of email.
 */
export async function resendCodeWith(context: RegistrationContext): Promise<ResendCodeResult> {
  const now = context.now();

  // 1. The address of the attempt comes from the signed cookie.
  const email = readAttemptCookie(context.cookies, context.secret);

  if (!email) {
    return {
      ok: false,
      error: { code: "attempt_not_found", message: registrationContent.messages.attemptNotFound }
    };
  }

  const normalizedEmail = normalizeEmail(email);
  const emailHash = hashForCounter(normalizedEmail, context.secret);
  const originHash = hashForCounter(context.origin ?? "unknown", context.secret);
  const counter = {
    increment: (key: string, windowStart: Date) => context.store.countAttempt(key, windowStart)
  };

  // 2. The limits of the attempts. The answer is the generic one.
  const attempts = await checkAttemptLimits(counter, { originHash, emailHash, now });

  if (!attempts.allowed) {
    return {
      ok: false,
      error: { code: "too_many_attempts", message: registrationContent.messages.tooManyAttempts }
    };
  }

  // 3. The pending attempt of that address.
  const attempt = await context.store.findAttemptByEmail(emailHash);

  if (!attempt) {
    return {
      ok: false,
      error: { code: "attempt_not_found", message: registrationContent.messages.attemptNotFound }
    };
  }

  // 4. An attempt that already expired is deleted: the email is not reserved and
  //    the person starts again from the form.
  if (isAttemptExpired(attempt.expiresAt, now)) {
    await context.store.deleteAttempt(attempt.id);

    return {
      ok: false,
      error: { code: "attempt_not_found", message: registrationContent.messages.attemptNotFound }
    };
  }

  // 5. The new code. The previous attempt is deleted first, so that the code it
  //    held stops working the moment the new one is sent (FR-008).
  const code = generateVerificationCode();
  let attemptId: string;

  try {
    await context.store.deleteAttempt(attempt.id);

    attemptId = await context.store.createAttempt({
      privateDevelopmentName: attempt.privateDevelopmentName,
      privateDevelopmentKind: attempt.privateDevelopmentKind,
      postalCode: attempt.postalCode,
      personName: attempt.personName,
      email: attempt.email,
      emailHash,
      codeHash: hashVerificationCode(code, context.secret),
      codeExpiresAt: codeExpiresAt(now),
      originHash: attempt.originHash,
      passwordCiphertext: attempt.passwordCiphertext,
      expiresAt: attemptExpiresAt(now)
    });
  } catch {
    return {
      ok: false,
      error: { code: "email_not_sent", message: registrationContent.messages.emailNotSent }
    };
  }

  // 6. The email with the new code. When the provider fails, the new attempt is
  //    deleted and nothing is left behind.
  try {
    await context.email.send({
      to: attempt.email,
      ...buildConfirmationEmail({
        privateDevelopmentName: attempt.privateDevelopmentName,
        code,
        expirationMinutes: 15
      })
    });
  } catch {
    await context.store.deleteAttempt(attemptId);

    return {
      ok: false,
      error: { code: "email_not_sent", message: registrationContent.messages.emailNotSent }
    };
  }

  // 7. The cookie of the attempt is refreshed, so that the screen remembers the
  //    address for the whole life of the attempt.
  setAttemptCookie(context.cookies, attempt.email, context.secret);

  return { ok: true };
}

/**
 * The action that sends the code again, with the collaborators of the request.
 */
export async function resendCode(): Promise<ResendCodeResult> {
  const environment = getServerEnvironment();
  const requestHeaders = await headers();
  const requestCookies = await cookies();

  const context: RegistrationContext = {
    store: createSupabaseRegistrationStore(createServiceClient()),
    email: createResendProvider({
      apiKey: environment.RESEND_API_KEY,
      from: environment.EMAIL_FROM
    }),
    cookies: cookieStoreOf(requestCookies),
    origin: readOriginAddress(requestHeaders),
    userAgent: requestHeaders.get("user-agent"),
    secret: environment.PASSWORD_CIPHER_KEY,
    signIn: async () => null,
    signOut: async () => {},
    now: () => new Date()
  };

  return resendCodeWith(context);
}

/**
 * The cookies of the request, with the shape that the actions expect.
 */
function cookieStoreOf(store: {
  get(name: string): { value: string } | undefined;
  set(name: string, value: string, options: Record<string, unknown>): void;
  delete(name: string): void;
}): CookieStore {
  return store;
}
