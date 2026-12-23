import { describe, expect, it } from "vitest";

import {
  CODE_EXPIRATION_MINUTES,
  codeExpiresAt,
  generateVerificationCode,
  hashVerificationCode,
  isCodeExpired,
  verifyVerificationCode
} from "@/lib/auth/code";

/**
 * The code of the confirmation: six digits, random, stored hashed and compared
 * without leaking the time it takes.
 */
const secret = "a-secret-of-the-tests";

describe("the code of the confirmation", () => {
  it("is six digits", () => {
    const code = generateVerificationCode();

    expect(code).toMatch(/^[0-9]{6}$/);
  });

  it("is different on every call", () => {
    const codes = new Set(Array.from({ length: 20 }, () => generateVerificationCode()));

    expect(codes.size).toBeGreaterThan(18);
  });

  it("expires after fifteen minutes", () => {
    const now = new Date("2026-12-22T10:00:00.000Z");

    expect(CODE_EXPIRATION_MINUTES).toBe(15);
    expect(codeExpiresAt(now).toISOString()).toBe("2026-12-22T10:15:00.000Z");
  });

  it("knows that an expired code is expired", () => {
    const now = new Date("2026-12-22T10:00:00.000Z");

    expect(isCodeExpired(codeExpiresAt(now), now)).toBe(false);
    expect(isCodeExpired(codeExpiresAt(now), new Date("2026-12-22T10:16:00.000Z"))).toBe(true);
  });

  it("is never stored in the clear", () => {
    const hash = hashVerificationCode("123456", secret);

    expect(hash).not.toContain("123456");
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("hashes the same code in the same way", () => {
    expect(hashVerificationCode("123456", secret)).toBe(hashVerificationCode("123456", secret));
  });

  it("does not accept a code that does not match the hash", () => {
    const hash = hashVerificationCode("123456", secret);

    expect(verifyVerificationCode("123456", hash, secret)).toBe(true);
    expect(verifyVerificationCode("654321", hash, secret)).toBe(false);
  });

  it("does not accept a hash that was changed", () => {
    const hash = hashVerificationCode("123456", secret);
    const tampered = hash.slice(0, -1) + (hash.endsWith("a") ? "b" : "a");

    expect(verifyVerificationCode("123456", tampered, secret)).toBe(false);
  });
});
