"use server";

import { cookies, headers } from "next/headers";

import {
  createSupabaseRegistrationStore,
  type RegistrationContext
} from "@/features/registration/actions/registration-store";
import { registrationContent } from "@/features/registration/content";
import { getServerEnvironment } from "@/lib/config";
import { hashVerificationCode, isAttemptExpired, isCodeExpired } from "@/lib/auth/code";
import { decryptPassword } from "@/lib/auth/password-cipher";
import {
  checkAccountCreationLimits,
  checkAttemptLimits,
  hashForCounter
} from "@/lib/auth/rate-limit";
import { clearAttemptCookie, readAttemptCookie, sessionIdOf } from "@/lib/auth/session";
import { createRequestClient } from "@/lib/db/client";
import { createServiceClient } from "@/lib/db/service";
import { normalizeEmail } from "@/lib/validation/registration";

/**
 * The action of the confirmation.
 *
 * The account is created at the confirmation, from the server, so that a
 * registration that nobody confirms never reserves the email (FR-007, FR-009).
 * The person, the private development, the role, the session and the entry of the
 * audit are written in one transaction of the database, and when that transaction
 * fails the account is deleted, so that nothing is left behind (FR-010).
 */
export type ConfirmRegistrationErrorCode =
  | "invalid_code"
  | "code_expired"
  | "attempt_not_found"
  | "too_many_attempts"
  | "registration_failed";

export interface ConfirmRegistrationError {
  code: ConfirmRegistrationErrorCode;
  message: string;
}

export type ConfirmRegistrationResult =
  { ok: true } | { ok: false; error: ConfirmRegistrationError };

/**
 * The action with the collaborators it needs, so that the rules of the flow can be
 * checked without a database.
 */
export async function confirmRegistrationWith(
  context: RegistrationContext,
  input: { code: string }
): Promise<ConfirmRegistrationResult> {
  const now = context.now();

  // 1. The address of the attempt comes from the signed cookie, so that it has a
  //    single source of truth and it never travels in the address of the page.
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

  // 2. The limits of the attempts.
  const attempts = await checkAttemptLimits(
    { increment: (key, windowStart) => context.store.countAttempt(key, windowStart) },
    { originHash, emailHash, now }
  );

  if (!attempts.allowed) {
    return {
      ok: false,
      error: { code: "too_many_attempts", message: registrationContent.messages.tooManyAttempts }
    };
  }

  // 3. The limit of the accounts confirmed by one origin in a week. It is counted
  //    here, where the account is really created, and not in the form (FR-029).
  const accounts = await checkAccountCreationLimits(
    { increment: (key, windowStart) => context.store.countAttempt(key, windowStart) },
    { originHash, now }
  );

  if (!accounts.allowed) {
    return {
      ok: false,
      error: { code: "too_many_attempts", message: registrationContent.messages.tooManyAttempts }
    };
  }

  // 4. The pending attempt, locked by the function of the confirmation.
  const codeHash = hashVerificationCode(input.code.trim(), context.secret);
  const attempt = await context.store.findAttempt(emailHash, codeHash);

  if (!attempt) {
    return {
      ok: false,
      error: { code: "invalid_code", message: registrationContent.messages.codeInvalid }
    };
  }

  // 4. The attempt that already expired is not usable: the email is not reserved
  //    and the person starts again from the form (FR-026).
  if (isAttemptExpired(attempt.expiresAt, now)) {
    await context.store.deleteAttempt(attempt.id);

    return {
      ok: false,
      error: { code: "attempt_not_found", message: registrationContent.messages.attemptNotFound }
    };
  }

  if (isCodeExpired(attempt.codeExpiresAt, now)) {
    return {
      ok: false,
      error: { code: "code_expired", message: registrationContent.messages.codeExpired }
    };
  }

  // 5. The account of the person, with the identity already confirmed.
  const password = decryptPassword(attempt.passwordCiphertext, context.secret);
  let accountId: string;

  try {
    accountId = await context.store.createConfirmedAccount(normalizedEmail, password);
  } catch {
    return {
      ok: false,
      error: {
        code: "registration_failed",
        message: registrationContent.messages.registrationFailed
      }
    };
  }

  // 6. The session of the platform, which the row of the session records.
  const sessionId = await context.signIn(normalizedEmail, password);

  if (!sessionId) {
    await context.store.deleteAccount(accountId);

    return {
      ok: false,
      error: {
        code: "registration_failed",
        message: registrationContent.messages.registrationFailed
      }
    };
  }

  // 7. The whole registration in one transaction of the database.
  try {
    await context.store.confirmRegistration({
      emailHash,
      codeHash,
      personId: accountId,
      personName: attempt.personName,
      email: attempt.email,
      emailNormalized: normalizedEmail,
      privateDevelopmentName: attempt.privateDevelopmentName,
      privateDevelopmentKind: attempt.privateDevelopmentKind,
      postalCode: attempt.postalCode,
      supabaseSessionId: sessionId,
      ipHash: originHash,
      userAgent: context.userAgent
    });
  } catch {
    // Nothing is left behind: the account is deleted and the session is closed.
    await context.store.deleteAccount(accountId);
    await context.signOut();

    return {
      ok: false,
      error: {
        code: "registration_failed",
        message: registrationContent.messages.registrationFailed
      }
    };
  }

  // 8. The attempt is done, so its cookie is not needed anymore.
  clearAttemptCookie(context.cookies);

  return { ok: true };
}

/**
 * The action of the confirmation, with the collaborators of the request.
 */
export async function confirmRegistration(input: {
  code: string;
}): Promise<ConfirmRegistrationResult> {
  const environment = getServerEnvironment();
  const requestHeaders = await headers();
  const requestCookies = await cookies();
  const requestClient = await createRequestClient();

  const context: RegistrationContext = {
    store: createSupabaseRegistrationStore(createServiceClient()),
    email: {
      async send() {}
    },
    cookies: cookieStoreOf(requestCookies),
    origin: readOriginAddressOf(requestHeaders),
    userAgent: requestHeaders.get("user-agent"),
    secret: environment.PASSWORD_CIPHER_KEY,
    signIn: async (email: string, password: string) => {
      const { data, error } = await requestClient.auth.signInWithPassword({ email, password });

      if (error || !data.session) {
        return null;
      }

      return sessionIdOf(data.session.access_token);
    },
    signOut: async () => {
      await requestClient.auth.signOut();
    },
    now: () => new Date()
  };

  return confirmRegistrationWith(context, input);
}

function cookieStoreOf(store: {
  get(name: string): { value: string } | undefined;
  set(name: string, value: string, options: Record<string, unknown>): void;
  delete(name: string): void;
}) {
  return store;
}

function readOriginAddressOf(headers: Headers): string | null {
  return (
    headers.get("x-real-ip")?.trim() ??
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null
  );
}
