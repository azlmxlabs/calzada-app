import { randomBytes } from "node:crypto";

import { describe, expect, it } from "vitest";

import { decryptPassword, encryptPassword } from "@/lib/auth/password-cipher";

/**
 * The password of the pending attempt: it travels protected, and the row of the
 * attempt never holds a readable password.
 */
const key = randomBytes(32).toString("base64");
const otherKey = randomBytes(32).toString("base64");

describe("the protection of the password", () => {
  it("returns the password that was protected", () => {
    const ciphertext = encryptPassword("Privada2026!", key);

    expect(decryptPassword(ciphertext, key)).toBe("Privada2026!");
  });

  it("never holds the password in the clear", () => {
    const ciphertext = encryptPassword("Privada2026!", key);

    expect(ciphertext).not.toContain("Privada2026!");
    expect(ciphertext).not.toContain("Privada");
  });

  it("protects the same password differently every time", () => {
    const first = encryptPassword("Privada2026!", key);
    const second = encryptPassword("Privada2026!", key);

    expect(first).not.toBe(second);
    expect(decryptPassword(first, key)).toBe(decryptPassword(second, key));
  });

  it("does not open the password with another key", () => {
    const ciphertext = encryptPassword("Privada2026!", key);

    expect(() => decryptPassword(ciphertext, otherKey)).toThrow();
  });

  it("does not open a password that was changed", () => {
    const ciphertext = encryptPassword("Privada2026!", key);
    const tampered = ciphertext.slice(0, -4) + "AAAA";

    expect(() => decryptPassword(tampered, key)).toThrow();
  });
});
