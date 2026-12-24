import { describe, expect, it } from "vitest";

import { resendCodeWith } from "@/features/registration/actions/resend-code";
import type {
  AttemptData,
  PendingAttempt,
  RegistrationContext
} from "@/features/registration/actions/registration-store";
import {
  ATTEMPT_EXPIRATION_HOURS,
  codeExpiresAt,
  CODE_EXPIRATION_MINUTES,
  isAttemptExpired,
  isCodeExpired
} from "@/lib/auth/code";
import { purgeExpired, type PurgeStore } from "@/lib/auth/purge";
import { ATTEMPT_COOKIE_NAME, signAttempt } from "@/lib/auth/session";

/**
 * The expirations of the feature: the code lasts fifteen minutes and the attempt
 * lasts twenty-four hours. Nothing stays waiting for the confirmation forever
 * (FR-026), and the scheduled route deletes what expired.
 */
const SECRET = "a-secret-long-enough-for-the-tests-of-the-registration";
const NOW = new Date("2026-12-22T10:00:00.000Z");

const ATTEMPT: AttemptData = {
  privateDevelopmentName: "Privada Los Nogales",
  privateDevelopmentKind: "private_development",
  postalCode: "06700",
  personName: "Ana López",
  email: "ana@example.com",
  emailHash: "hash-of-the-email",
  codeHash: "hash-of-the-old-code",
  codeExpiresAt: new Date("2026-12-22T10:15:00.000Z"),
  originHash: "hash-of-the-origin",
  passwordCiphertext: "the-cipher-of-the-password",
  expiresAt: new Date("2026-12-23T10:00:00.000Z")
};

describe("the expiration of the code", () => {
  it("lasts fifteen minutes", () => {
    expect(CODE_EXPIRATION_MINUTES).toBe(15);
    expect(codeExpiresAt(NOW).toISOString()).toBe("2026-12-22T10:15:00.000Z");
  });

  it("stops working the moment it expires", () => {
    const expiresAt = new Date("2026-12-22T10:15:00.000Z");

    expect(isCodeExpired(expiresAt, expiresAt)).toBe(true);
    expect(isCodeExpired(expiresAt, new Date("2026-12-22T10:14:59.000Z"))).toBe(false);
  });
});

describe("the expiration of the attempt", () => {
  it("lasts twenty-four hours", () => {
    expect(ATTEMPT_EXPIRATION_HOURS).toBe(24);
  });

  it("stops working the moment it expires", () => {
    const expiresAt = new Date("2026-12-22T10:00:00.000Z");

    expect(isAttemptExpired(expiresAt, NOW)).toBe(true);
    expect(isAttemptExpired(new Date("2026-12-22T10:00:01.000Z"), NOW)).toBe(false);
  });

  it("does not let the person ask for a new code of an attempt that expired", async () => {
    const deleted: string[] = [];
    const cookies = new Map<string, string>([
      [ATTEMPT_COOKIE_NAME, signAttempt(ATTEMPT.email, SECRET)]
    ]);
    const attempt: PendingAttempt = {
      id: "attempt-1",
      ...ATTEMPT,
      expiresAt: new Date("2026-12-22T09:00:00.000Z")
    };

    const context: RegistrationContext = {
      store: {
        async emailExists() {
          return false;
        },
        async createAttempt() {
          return "attempt-2";
        },
        async deleteAttempt(id: string) {
          deleted.push(id);
        },
        async countAttempt() {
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
      signIn: async () => "session-1",
      signOut: async () => {},
      now: () => NOW
    };

    const result = await resendCodeWith(context);

    expect(result.ok).toBe(false);
    expect(deleted).toContain("attempt-1");
  });
});

describe("the purge of what expired", () => {
  it("deletes the attempts that expired and the windows of the counters that are old", async () => {
    const calls: { attempts: Date[]; counters: Date[] } = { attempts: [], counters: [] };

    const store: PurgeStore = {
      async deleteExpiredAttempts(now: Date) {
        calls.attempts.push(now);
        return 3;
      },
      async deleteOldCounters(now: Date) {
        calls.counters.push(now);
        return 7;
      }
    };

    const result = await purgeExpired(NOW, store);

    expect(result).toEqual({ attempts: 3, counters: 7 });
    expect(calls.attempts).toEqual([NOW]);
    expect(calls.counters).toEqual([NOW]);
  });

  it("answers the same shape when it runs again and finds nothing to delete", async () => {
    const store: PurgeStore = {
      async deleteExpiredAttempts() {
        return 0;
      },
      async deleteOldCounters() {
        return 0;
      }
    };

    const result = await purgeExpired(NOW, store);

    expect(result).toEqual({ attempts: 0, counters: 0 });
  });
});
