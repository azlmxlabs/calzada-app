import { describe, expect, it } from "vitest";

import { resendCodeWith, type ResendCodeResult } from "@/features/registration/actions/resend-code";
import type {
  AttemptData,
  PendingAttempt,
  RegistrationContext
} from "@/features/registration/actions/registration-store";
import { hashVerificationCode } from "@/lib/auth/code";
import { ATTEMPT_COOKIE_NAME, signAttempt } from "@/lib/auth/session";
import type { EmailMessage } from "@/lib/email/provider";

/**
 * The action that sends the code again.
 *
 * The person asks for a new code when the one they received did not arrive or
 * already expired. The answer never says whether the address belongs to a person
 * of the platform, and the previous code stops working the moment the new one is
 * sent (FR-008).
 */
const SECRET = "a-secret-long-enough-for-the-tests-of-the-registration";
const NOW = new Date("2026-12-22T10:00:00.000Z");
const EMAIL = "ana@example.com";

const ATTEMPT: AttemptData = {
  privateDevelopmentName: "Privada Los Nogales",
  privateDevelopmentKind: "private_development",
  postalCode: "06700",
  personName: "Ana López",
  email: EMAIL,
  emailHash: "hash-of-the-email",
  codeHash: "hash-of-the-old-code",
  codeExpiresAt: new Date("2026-12-22T10:15:00.000Z"),
  originHash: "hash-of-the-origin",
  passwordCiphertext: "the-cipher-of-the-password",
  expiresAt: new Date("2026-12-23T10:00:00.000Z")
};

function contextOf(
  options: {
    attempt?: PendingAttempt | null;
    withoutCookie?: boolean;
    emailCount?: number;
    failOnSend?: boolean;
  } = {}
) {
  const attempts: AttemptData[] = [];
  const deleted: string[] = [];
  const sent: EmailMessage[] = [];
  const cookies = new Map<string, string>();

  if (!options.withoutCookie) {
    cookies.set(ATTEMPT_COOKIE_NAME, signAttempt(EMAIL, SECRET));
  }

  const attempt: PendingAttempt | null =
    options.attempt === undefined ? { id: "attempt-1", ...ATTEMPT } : options.attempt;

  const context: RegistrationContext = {
    store: {
      async emailExists() {
        return false;
      },
      async createAttempt(next: AttemptData) {
        attempts.push(next);
        return "attempt-2";
      },
      async deleteAttempt(id: string) {
        deleted.push(id);
      },
      async countAttempt(key: string) {
        if (key.startsWith("email:")) {
          return options.emailCount ?? 1;
        }

        return 1;
      },
      async findAttempt() {
        return null;
      },
      async findAttemptByEmail() {
        return attempt;
      },
      async createConfirmedAccount() {
        return "account-1";
      },
      async deleteAccount() {},
      async confirmRegistration() {
        return "home-1";
      },
      async deleteExpiredAttempts() {
        return 0;
      },
      async deleteOldCounters() {
        return 0;
      }
    },
    email: {
      async send(message: EmailMessage) {
        if (options.failOnSend) {
          throw new Error("the provider of the email failed");
        }

        sent.push(message);
      }
    },
    cookies: {
      get(name: string) {
        const value = cookies.get(name);
        return value === undefined ? undefined : { value };
      },
      set(name: string, value: string) {
        cookies.set(name, value);
      },
      delete(name: string) {
        cookies.delete(name);
      }
    },
    origin: "203.0.113.7",
    userAgent: "a-browser",
    secret: SECRET,
    signIn: async () => "session-1",
    signOut: async () => {},
    now: () => NOW
  };

  return { context, attempts, deleted, sent, cookies };
}

function errorOf(result: ResendCodeResult) {
  if (result.ok) {
    throw new Error("the action was accepted and it should not have been");
  }

  return result.error;
}

describe("the action that sends the code again", () => {
  it("sends a new code and invalidates the previous one", async () => {
    const { context, attempts, deleted, sent } = contextOf();

    const result = await resendCodeWith(context);

    expect(result.ok).toBe(true);
    expect(sent).toHaveLength(1);
    expect(attempts).toHaveLength(1);

    // The previous attempt is deleted, so its code stops working.
    expect(deleted).toContain("attempt-1");
    expect(attempts[0]?.codeHash).not.toBe(ATTEMPT.codeHash);
  });

  it("the code that is sent is the one of the new attempt", async () => {
    const { context, attempts, sent } = contextOf();

    await resendCodeWith(context);

    const code = /es ([0-9]{6})/.exec(sent[0]?.text ?? "")?.[1];

    expect(code).toBeDefined();
    expect(hashVerificationCode(String(code), SECRET)).toBe(attempts[0]?.codeHash);
  });

  it("keeps the data of the attempt, so the person types nothing again", async () => {
    const { context, attempts } = contextOf();

    await resendCodeWith(context);

    expect(attempts[0]).toMatchObject({
      privateDevelopmentName: ATTEMPT.privateDevelopmentName,
      privateDevelopmentKind: ATTEMPT.privateDevelopmentKind,
      postalCode: ATTEMPT.postalCode,
      personName: ATTEMPT.personName,
      email: ATTEMPT.email,
      passwordCiphertext: ATTEMPT.passwordCiphertext
    });
  });

  it("answers that there is no pending attempt when the cookie is missing", async () => {
    const { context, sent } = contextOf({ withoutCookie: true });

    const result = await resendCodeWith(context);

    expect(errorOf(result).code).toBe("attempt_not_found");
    expect(sent).toHaveLength(0);
  });

  it("answers that there is no pending attempt when the attempt is not there", async () => {
    const { context, sent } = contextOf({ attempt: null });

    const result = await resendCodeWith(context);

    expect(errorOf(result).code).toBe("attempt_not_found");
    expect(sent).toHaveLength(0);
  });

  it("says the same thing when the cookie is missing and when the attempt is not there", async () => {
    const withoutCookie = await resendCodeWith(contextOf({ withoutCookie: true }).context);
    const withoutAttempt = await resendCodeWith(contextOf({ attempt: null }).context);

    expect(errorOf(withoutCookie).message).toBe(errorOf(withoutAttempt).message);
  });

  it("refuses when the limit of the attempts of the email is passed", async () => {
    const { context, sent, attempts } = contextOf({ emailCount: 6 });

    const result = await resendCodeWith(context);

    expect(errorOf(result).code).toBe("too_many_attempts");
    expect(sent).toHaveLength(0);
    expect(attempts).toHaveLength(0);
  });

  it("the message of the limit does not say whether the address exists", async () => {
    const refused = await resendCodeWith(contextOf({ emailCount: 6 }).context);
    const missing = await resendCodeWith(contextOf({ attempt: null }).context);

    expect(errorOf(refused).message).not.toMatch(/correo|correo electrónico/i);
    expect(errorOf(missing).message).toBe(
      "No encontramos un registro pendiente. Vuelve a empezar desde el formulario."
    );
  });

  it("deletes the new attempt when the provider of the email fails", async () => {
    const { context, deleted, attempts } = contextOf({ failOnSend: true });

    const result = await resendCodeWith(context);

    expect(errorOf(result).code).toBe("email_not_sent");
    expect(attempts).toHaveLength(1);
    expect(deleted).toContain("attempt-2");
  });

  it("deletes the attempt that already expired", async () => {
    const { context, deleted, sent } = contextOf({
      attempt: {
        id: "attempt-1",
        ...ATTEMPT,
        expiresAt: new Date("2026-12-22T09:00:00.000Z")
      }
    });

    const result = await resendCodeWith(context);

    expect(errorOf(result).code).toBe("attempt_not_found");
    expect(deleted).toContain("attempt-1");
    expect(sent).toHaveLength(0);
  });
});
