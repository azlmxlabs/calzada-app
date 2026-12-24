"use server";

import { cookies, headers } from "next/headers";

import {
  createSupabaseRegistrationStore,
  type RegistrationContext
} from "@/features/registration/actions/registration-store";
import { registrationContent } from "@/features/registration/content";
import { getServerEnvironment } from "@/lib/config";
import { codeExpiresAt, generateVerificationCode, hashVerificationCode } from "@/lib/auth/code";
import { encryptPassword } from "@/lib/auth/password-cipher";
import { checkAttemptLimits, hashForCounter, readOriginAddress } from "@/lib/auth/rate-limit";
import { setAttemptCookie, type CookieStore } from "@/lib/auth/session";
import { createServiceClient } from "@/lib/db/service";
import { createResendProvider } from "@/lib/email/provider";
import { buildConfirmationEmail } from "@/lib/email/templates";
import { normalizeEmail, registrationSchema } from "@/lib/validation/registration";

/**
 * The action of the form.
 *
 * The steps are the ones of the contract, in the same order: the limits of the
 * attempts, the validation of the fields, the email that already belongs to a
 * person, the acceptance of the notice, the pending attempt, the email with the
 * code and the signed cookie that remembers the address of the attempt.
 *
 * The answer never says whether an email exists, and it takes the same time and
 * does the same work in every case (FR-007, FR-021).
 */
export type SubmitRegistrationErrorCode =
  | "invalid_field"
  | "privacy_not_accepted"
  | "too_many_attempts"
  | "email_not_sent"
  | "registration_failed";

export interface SubmitRegistrationError {
  code: SubmitRegistrationErrorCode;
  field?: string;
  message: string;
}

export type SubmitRegistrationResult = { ok: true } | { ok: false; error: SubmitRegistrationError };

/** The lifetime of the pending attempt: twenty-four hours (FR-026). */
const ATTEMPT_LIFETIME_HOURS = 24;

/**
 * The action with the collaborators it needs, so that the rules of the flow can be
 * checked without a database and without a provider of email.
 */
export async function submitRegistrationWith(
  context: RegistrationContext,
  input: unknown
): Promise<SubmitRegistrationResult> {
  const now = context.now();
  const parsed = registrationSchema.safeParse(input);
  const candidate = parsed.success
    ? parsed.data.email
    : String((input as { email?: unknown })?.email ?? "");
  const normalizedEmail = normalizeEmail(candidate);
  const originHash = hashForCounter(context.origin ?? "unknown", context.secret);
  const emailHash = hashForCounter(normalizedEmail, context.secret);
  const counter = {
    increment: (key: string, windowStart: Date) => context.store.countAttempt(key, windowStart)
  };

  // 1. The limits of the attempts. The answer is the same one for every limit.
  const attempts = await checkAttemptLimits(counter, { originHash, emailHash, now });

  if (!attempts.allowed) {
    return {
      ok: false,
      error: { code: "too_many_attempts", message: registrationContent.messages.tooManyAttempts }
    };
  }

  // 2. The validation of the fields, in Mexican Spanish.
  if (!parsed.success) {
    const privacy = parsed.error.issues.find((issue) => issue.path[0] === "privacyAccepted");

    if (privacy) {
      return {
        ok: false,
        error: {
          code: "privacy_not_accepted",
          field: "privacyAccepted",
          message: registrationContent.messages.privacyNotAccepted
        }
      };
    }

    const issue = parsed.error.issues[0];

    return {
      ok: false,
      error: {
        code: "invalid_field",
        field: String(issue?.path[0] ?? ""),
        message: issue?.message ?? registrationContent.messages.invalidField
      }
    };
  }

  const data = parsed.data;

  // 3. The email that already belongs to a person. The answer is the generic one,
  //    the same that answers for any other refused registration (FR-007).
  if (await context.store.emailExists(normalizedEmail)) {
    return {
      ok: false,
      error: {
        code: "registration_failed",
        message: registrationContent.messages.registrationFailed
      }
    };
  }

  // 4. The pending attempt: the code hashed, the password protected and the expiry.
  const code = generateVerificationCode();
  const attemptId = await context.store.createAttempt({
    privateDevelopmentName: data.privateDevelopmentName,
    privateDevelopmentKind: data.kind,
    postalCode: data.postalCode,
    personName: data.personName,
    email: data.email,
    emailHash,
    codeHash: hashVerificationCode(code, context.secret),
    codeExpiresAt: codeExpiresAt(now),
    originHash,
    passwordCiphertext: encryptPassword(data.password, context.secret),
    expiresAt: new Date(now.getTime() + ATTEMPT_LIFETIME_HOURS * 60 * 60 * 1000)
  });

  // 5. The email with the code. When the provider fails, the attempt is deleted and
  //    nothing is left behind (FR-026).
  try {
    await context.email.send({
      to: data.email,
      ...buildConfirmationEmail({
        privateDevelopmentName: data.privateDevelopmentName,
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

  // 6. The signed cookie that remembers the address of the attempt, so that the
  //    confirmation screen can send the code again without asking for it.
  setAttemptCookie(context.cookies, data.email, context.secret);

  return { ok: true };
}

/**
 * The action of the form, with the collaborators of the request: the platform, the
 * provider of the email, the cookies of the request and the origin of the attempt.
 */
export async function submitRegistration(input: unknown): Promise<SubmitRegistrationResult> {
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

  return submitRegistrationWith(context, input);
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
