import { describe, expect, it } from "vitest";

import {
  confirmRegistrationWith,
  type ConfirmRegistrationResult
} from "@/features/registration/actions/confirm-registration";
import type {
  PendingAttempt,
  RegistrationContext
} from "@/features/registration/actions/registration-store";
import { encryptPassword } from "@/lib/auth/password-cipher";
import { ACCOUNT_CREATION_LIMIT } from "@/lib/auth/rate-limit";
import { ATTEMPT_COOKIE_NAME, signAttempt } from "@/lib/auth/session";

/**
 * The action of the confirmation. It creates the account at the confirmation, so
 * that a registration that nobody confirms never reserves the email, and it deletes
 * the account when the write of the private development fails.
 */
const SECRET = Buffer.alloc(32, 7).toString("base64");
const NOW = new Date("2026-12-22T10:00:00.000Z");
const EMAIL = "ana@example.com";

function contextOf(
  options: { attempt?: PendingAttempt | null; failOnWrite?: boolean; accountCount?: number } = {}
) {
  const accounts: { email: string; password: string }[] = [];
  const removedAccounts: string[] = [];
  const confirmations: unknown[] = [];
  const signIns: { email: string; password: string }[] = [];
  const cookies = new Map<string, string>();
  cookies.set(ATTEMPT_COOKIE_NAME, signAttempt(EMAIL, SECRET));

  const attempt: PendingAttempt | null =
    options.attempt === undefined
      ? {
          id: "attempt-1",
          privateDevelopmentName: "Privada Los Nogales",
          privateDevelopmentKind: "private_development",
          postalCode: "06700",
          personName: "Ana López",
          email: EMAIL,
          emailHash: "hash-of-the-email",
          codeHash: "hash-of-the-code",
          codeExpiresAt: new Date("2026-12-22T10:15:00.000Z"),
          originHash: "hash-of-the-origin",
          passwordCiphertext: encryptPassword("Privada2026!", SECRET),
          expiresAt: new Date("2026-12-23T10:00:00.000Z")
        }
      : options.attempt;

  const context: RegistrationContext = {
    store: {
      async emailExists() {
        return false;
      },
      async createAttempt() {
        return "attempt-1";
      },
      async deleteAttempt() {},
      async countAttempt(key: string) {
        if (key.startsWith("account:")) {
          return options.accountCount ?? 1;
        }

        return 1;
      },
      async findAttempt() {
        return attempt;
      },
      async findAttemptByEmail() {
        return attempt;
      },
      async createConfirmedAccount(email: string, password: string) {
        accounts.push({ email, password });
        return "account-1";
      },
      async deleteAccount(accountId: string) {
        removedAccounts.push(accountId);
      },
      async confirmRegistration(input: unknown) {
        if (options.failOnWrite) {
          throw new Error("the write of the private development failed");
        }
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
    email: { async send() {} },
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
    signIn: async (email: string, password: string) => {
      signIns.push({ email, password });
      return "session-1";
    },
    signOut: async () => {},
    now: () => NOW
  };

  return { context, accounts, removedAccounts, confirmations, signIns, cookies };
}

function errorOf(result: ConfirmRegistrationResult) {
  if (result.ok) {
    throw new Error("the confirmation was accepted and it should not have been");
  }
  return result.error;
}

describe("the action of the confirmation", () => {
  it("creates the account and the private development when the code is right", async () => {
    const { context, accounts, confirmations, signIns } = contextOf();

    const result = await confirmRegistrationWith(context, { code: "123456" });

    expect(result.ok).toBe(true);
    expect(accounts).toEqual([{ email: EMAIL, password: "Privada2026!" }]);
    expect(confirmations).toHaveLength(1);
    expect(signIns).toHaveLength(1);
  });

  it("writes the person, the home and the role in the transaction of the database", async () => {
    const { context, confirmations } = contextOf();

    await confirmRegistrationWith(context, { code: "123456" });

    const confirmation = confirmations[0] as {
      personName: string;
      email: string;
      privateDevelopmentName: string;
      postalCode: string;
      personId: string;
    };

    expect(confirmation.personName).toBe("Ana López");
    expect(confirmation.email).toBe(EMAIL);
    expect(confirmation.privateDevelopmentName).toBe("Privada Los Nogales");
    expect(confirmation.postalCode).toBe("06700");
    expect(confirmation.personId).toBe("account-1");
  });

  it("deletes the account when the write of the private development fails", async () => {
    const { context, removedAccounts } = contextOf({ failOnWrite: true });

    const result = await confirmRegistrationWith(context, { code: "123456" });

    expect(errorOf(result).code).toBe("registration_failed");
    expect(removedAccounts).toEqual(["account-1"]);
  });

  it("answers with the error of the code when the code is not right", async () => {
    const { context, accounts } = contextOf({ attempt: null });

    const result = await confirmRegistrationWith(context, { code: "999999" });

    expect(errorOf(result).code).toBe("invalid_code");
    expect(accounts).toHaveLength(0);
  });

  it("answers that there is no pending attempt when the cookie is missing", async () => {
    const { context, cookies, accounts } = contextOf();
    cookies.delete(ATTEMPT_COOKIE_NAME);

    const result = await confirmRegistrationWith(context, { code: "123456" });

    expect(errorOf(result).code).toBe("attempt_not_found");
    expect(accounts).toHaveLength(0);
  });

  it("refuses the confirmation when the origin passed the limit of accounts of the week", async () => {
    const { context, accounts } = contextOf({ accountCount: ACCOUNT_CREATION_LIMIT + 1 });

    const result = await confirmRegistrationWith(context, { code: "123456" });

    expect(errorOf(result).code).toBe("too_many_attempts");
    expect(accounts).toHaveLength(0);
  });

  it("answers that the code expired when it is over", async () => {
    const { context } = contextOf({
      attempt: {
        id: "attempt-1",
        privateDevelopmentName: "Privada Los Nogales",
        privateDevelopmentKind: "private_development",
        postalCode: "06700",
        personName: "Ana López",
        email: EMAIL,
        emailHash: "hash-of-the-email",
        codeHash: "hash-of-the-code",
        codeExpiresAt: new Date("2026-12-22T09:59:00.000Z"),
        originHash: "hash-of-the-origin",
        passwordCiphertext: encryptPassword("Privada2026!", SECRET),
        expiresAt: new Date("2026-12-23T10:00:00.000Z")
      }
    });

    const result = await confirmRegistrationWith(context, { code: "123456" });

    expect(errorOf(result).code).toBe("code_expired");
  });
});
