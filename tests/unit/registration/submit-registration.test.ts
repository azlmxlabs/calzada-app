import { describe, expect, it } from "vitest";

import {
  submitRegistrationWith,
  type SubmitRegistrationResult
} from "@/features/registration/actions/submit-registration";
import type {
  AttemptData,
  RegistrationContext
} from "@/features/registration/actions/registration-store";
import { hashVerificationCode } from "@/lib/auth/code";
import { hashForCounter } from "@/lib/auth/rate-limit";
import { readAttempt, ATTEMPT_COOKIE_NAME } from "@/lib/auth/session";
import { createFakeEmailProvider } from "@/lib/email/provider";

/**
 * The action of the form. The order of the contract is the order of the steps:
 * the limits, the validation, the email, the notice, the pending attempt, the
 * email with the code and the signed cookie.
 */
const SECRET = Buffer.alloc(32, 7).toString("base64");
const NOW = new Date("2026-12-22T10:00:00.000Z");

const validInput = {
  privateDevelopmentName: "Privada Los Nogales",
  kind: "private_development" as const,
  postalCode: "06700",
  personName: "Ana López",
  email: "Ana.Lopez@Example.com",
  password: "Privada2026!",
  privacyAccepted: true
};

function contextOf(options: { existingEmails?: string[]; failOnSend?: boolean } = {}) {
  const attempts: AttemptData[] = [];
  const deleted: string[] = [];
  const counts: Record<string, number> = {};
  const accounts: { email: string; password: string }[] = [];
  const removedAccounts: string[] = [];
  const confirmations: unknown[] = [];
  const cookies = new Map<string, string>();
  const { provider, sent } = createFakeEmailProvider();

  const context: RegistrationContext = {
    store: {
      async emailExists(email: string) {
        return options.existingEmails?.includes(email) ?? false;
      },
      async createAttempt(attempt: AttemptData) {
        attempts.push(attempt);
        return `attempt-${attempts.length}`;
      },
      async deleteAttempt(id: string) {
        deleted.push(id);
      },
      async countAttempt(key: string) {
        counts[key] = (counts[key] ?? 0) + 1;
        return counts[key];
      },
      async findAttempt() {
        return null;
      },
      async findAttemptByEmail() {
        return null;
      },
      async createConfirmedAccount(email: string, password: string) {
        accounts.push({ email, password });
        return "account-1";
      },
      async deleteAccount(accountId: string) {
        removedAccounts.push(accountId);
      },
      async confirmRegistration(input: unknown) {
        confirmations.push(input);
        return "home-1";
      },
      async deleteExpiredAttempts() {
        return 0;
      },
      async deleteOldCounters() {
        return 0;
      }
    },
    email: options.failOnSend
      ? {
          async send() {
            throw new Error("the provider is down");
          }
        }
      : provider,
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

  return {
    context,
    attempts,
    deleted,
    counts,
    accounts,
    removedAccounts,
    confirmations,
    sent,
    cookies
  };
}

function errorOf(result: SubmitRegistrationResult) {
  if (result.ok) {
    throw new Error("the registration was accepted and it should not have been");
  }
  return result.error;
}

describe("the action of the form", () => {
  it("accepts a correct registration and sends the code", async () => {
    const { context, attempts, sent } = contextOf();

    const result = await submitRegistrationWith(context, validInput);

    expect(result.ok).toBe(true);
    expect(sent).toHaveLength(1);
    expect(sent[0]?.text).toMatch(/\b\d{6}\b/);
    expect(attempts).toHaveLength(1);
  });

  it("keeps the code hashed and the password protected in the pending attempt", async () => {
    const { context, attempts, sent } = contextOf();

    await submitRegistrationWith(context, validInput);

    const code = sent[0]?.text.match(/\b\d{6}\b/)?.[0] ?? "";
    const attempt = attempts[0];

    expect(code).not.toBe("");
    expect(attempt?.codeHash).toBe(hashVerificationCode(code, SECRET));
    expect(attempt?.passwordCiphertext).not.toContain("Privada2026!");
    expect(attempt?.emailHash).not.toContain("ana");
  });

  it("refuses a field that is not valid and says which one", async () => {
    const { context, attempts } = contextOf();

    const result = await submitRegistrationWith(context, { ...validInput, postalCode: "6700" });

    expect(errorOf(result).code).toBe("invalid_field");
    expect(errorOf(result).field).toBe("postalCode");
    expect(attempts).toHaveLength(0);
  });

  it("refuses the registration when the notice of privacy was not accepted", async () => {
    const { context } = contextOf();

    const result = await submitRegistrationWith(context, { ...validInput, privacyAccepted: false });

    expect(errorOf(result).code).toBe("privacy_not_accepted");
  });

  it("refuses the registration of an email that already exists without saying it", async () => {
    const { context, attempts, sent } = contextOf({ existingEmails: ["ana.lopez@example.com"] });

    const result = await submitRegistrationWith(context, validInput);

    const error = errorOf(result);

    expect(error.code).toBe("registration_failed");
    expect(error.message).not.toContain("ana@example.com");
    expect(error.message).not.toContain("ya está registrado");
    expect(attempts).toHaveLength(0);
    expect(sent).toHaveLength(0);
  });

  it("refuses the attempts of an origin that passed its limit", async () => {
    const { context, counts } = contextOf();
    const originKey = `origin:${hashForCounter("203.0.113.7", SECRET)}`;
    counts[originKey] = 20;

    const result = await submitRegistrationWith(context, validInput);

    expect(errorOf(result).code).toBe("too_many_attempts");
  });

  it("deletes the pending attempt when the email with the code could not be sent", async () => {
    const { context, deleted } = contextOf({ failOnSend: true });

    const result = await submitRegistrationWith(context, validInput);

    expect(errorOf(result).code).toBe("email_not_sent");
    expect(deleted).toHaveLength(1);
  });

  it("sets the signed cookie that remembers the address of the attempt", async () => {
    const { context, cookies } = contextOf();

    await submitRegistrationWith(context, validInput);

    const signed = cookies.get(ATTEMPT_COOKIE_NAME);

    expect(signed).toBeDefined();
    expect(readAttempt(signed, SECRET)).toBe("ana.lopez@example.com");
  });
});
