import { describe, expect, it } from "vitest";

import {
  ACCOUNT_CREATION_LIMIT,
  accountCreationCounterKey,
  ATTEMPT_WINDOW_MINUTES,
  checkAccountCreationLimits,
  checkAttemptLimits,
  emailCounterKey,
  EMAIL_ATTEMPT_LIMIT,
  hashForCounter,
  normalizeAddress,
  originCounterKey,
  ORIGIN_ATTEMPT_LIMIT,
  readOriginAddress,
  weekStartOf,
  windowStartOf,
  type AttemptCounter,
  type HeaderReader
} from "@/lib/auth/rate-limit";

/**
 * The limit of the attempts. The counter lives in the database, and the answer
 * never says whether an email is registered.
 */
function counterOf(counts: Record<string, number>): AttemptCounter {
  return {
    async increment(key: string): Promise<number> {
      counts[key] = (counts[key] ?? 0) + 1;
      return counts[key];
    }
  };
}

function headersOf(values: Record<string, string>): HeaderReader {
  return {
    get(name: string): string | null {
      return values[name.toLowerCase()] ?? null;
    }
  };
}

describe("the limit of the attempts", () => {
  it("names the counter of the origin and the counter of the email", () => {
    expect(originCounterKey("abc")).toBe("origin:abc");
    expect(emailCounterKey("abc")).toBe("email:abc");
  });

  it("never counts the address of the email in the clear", () => {
    const hash = hashForCounter("ana@example.com", "a-secret");

    expect(hash).not.toContain("ana");
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("starts the window at the beginning of the hour", () => {
    const now = new Date("2026-12-22T10:42:31.000Z");

    expect(ATTEMPT_WINDOW_MINUTES).toBe(60);
    expect(windowStartOf(now).toISOString()).toBe("2026-12-22T10:00:00.000Z");
  });

  it("allows the attempts that are under the limit", async () => {
    const result = await checkAttemptLimits(counterOf({}), {
      originHash: "origin-hash",
      emailHash: "email-hash",
      now: new Date("2026-12-22T10:00:00.000Z")
    });

    expect(result.allowed).toBe(true);
    expect(result.reason).toBeUndefined();
  });

  it("refuses the attempts of an origin that passed its limit", async () => {
    const counter = counterOf({ "origin:origin-hash": ORIGIN_ATTEMPT_LIMIT });

    const result = await checkAttemptLimits(counter, {
      originHash: "origin-hash",
      emailHash: "email-hash",
      now: new Date("2026-12-22T10:00:00.000Z")
    });

    expect(result.allowed).toBe(false);
    expect(result.reason).toBe("too_many_attempts");
  });

  it("refuses the attempts of an email that passed its limit", async () => {
    const counter = counterOf({ "email:email-hash": EMAIL_ATTEMPT_LIMIT });

    const result = await checkAttemptLimits(counter, {
      originHash: "origin-hash",
      emailHash: "email-hash",
      now: new Date("2026-12-22T10:00:00.000Z")
    });

    expect(result.allowed).toBe(false);
    expect(result.reason).toBe("too_many_attempts");
  });

  it("says the same thing when the limit is of the origin and when it is of the email", async () => {
    const byOrigin = await checkAttemptLimits(
      counterOf({ "origin:origin-hash": ORIGIN_ATTEMPT_LIMIT }),
      {
        originHash: "origin-hash",
        emailHash: "email-hash",
        now: new Date("2026-12-22T10:00:00.000Z")
      }
    );
    const byEmail = await checkAttemptLimits(
      counterOf({ "email:email-hash": EMAIL_ATTEMPT_LIMIT }),
      {
        originHash: "origin-hash",
        emailHash: "email-hash",
        now: new Date("2026-12-22T10:00:00.000Z")
      }
    );

    expect(byOrigin.reason).toBe(byEmail.reason);
  });
});

describe("the limit of the accounts of one origin", () => {
  it("names the counter of the accounts", () => {
    expect(accountCreationCounterKey("abc")).toBe("account:abc");
  });

  it("starts the window on the Monday of the week", () => {
    const now = new Date("2026-12-24T09:00:00.000Z");

    expect(weekStartOf(now).toISOString()).toBe("2026-12-21T00:00:00.000Z");
  });

  it("allows the accounts that are under the limit", async () => {
    const result = await checkAccountCreationLimits(counterOf({}), { originHash: "origin-hash" });

    expect(result.allowed).toBe(true);
    expect(result.reason).toBeUndefined();
  });

  it("refuses the account that passes the limit of the week", async () => {
    const counter = counterOf({ "account:origin-hash": ACCOUNT_CREATION_LIMIT });

    const result = await checkAccountCreationLimits(counter, { originHash: "origin-hash" });

    expect(result.allowed).toBe(false);
    expect(result.reason).toBe("too_many_attempts");
  });
});

describe("the origin of the attempt", () => {
  it("is the address of the client that the hosting sets", () => {
    expect(readOriginAddress(headersOf({ "x-real-ip": "203.0.113.7" }))).toBe("203.0.113.7");
  });

  it("falls back to the first address of the forwarded header", () => {
    const headers = headersOf({ "x-forwarded-for": "203.0.113.7, 70.41.3.18" });

    expect(readOriginAddress(headers)).toBe("203.0.113.7");
  });

  it("has no origin when the request carries none", () => {
    expect(readOriginAddress(headersOf({}))).toBeNull();
  });

  it("normalizes the address, so the same client always hashes the same", () => {
    expect(normalizeAddress(" 203.0.113.7:443 ")).toBe("203.0.113.7");
    expect(normalizeAddress("2001:DB8::1")).toBe("2001:db8::1");
  });
});
