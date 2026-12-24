import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * The code of the confirmation.
 *
 * It is six digits, it is random, it expires after fifteen minutes and the database
 * holds only its hash. The comparison is constant time, so that the answer does not
 * depend on how many digits were right.
 */

export const CODE_LENGTH = 6;
export const CODE_EXPIRATION_MINUTES = 15;

/**
 * The life of the pending attempt: twenty-four hours. After that, the attempt is
 * deleted and the email it stated is not reserved anymore (FR-026).
 */
export const ATTEMPT_EXPIRATION_HOURS = 24;

/**
 * A new code. The digits come from a cryptographic source of randomness, and a
 * digit that falls out of range is drawn again.
 */
export function generateVerificationCode(): string {
  let code = "";

  while (code.length < CODE_LENGTH) {
    for (const byte of randomBytes(CODE_LENGTH)) {
      if (byte < 250) {
        code += String(byte % 10);
      }
      if (code.length === CODE_LENGTH) {
        break;
      }
    }
  }

  return code;
}

/**
 * The hash of the code. It is bound to the secret of the environment, so that a
 * leaked table of hashes does not give the codes of anybody.
 */
export function hashVerificationCode(code: string, secret: string): string {
  return createHmac("sha256", secret).update(code).digest("hex");
}

/**
 * Whether the code is the one that was hashed. The comparison is constant time.
 */
export function verifyVerificationCode(code: string, hash: string, secret: string): boolean {
  const expected = Buffer.from(hashVerificationCode(code, secret), "hex");
  const given = Buffer.from(hash, "hex");

  if (expected.length !== given.length) {
    return false;
  }

  return timingSafeEqual(expected, given);
}

/** The moment the code stops working. */
export function codeExpiresAt(now: Date = new Date()): Date {
  return new Date(now.getTime() + CODE_EXPIRATION_MINUTES * 60 * 1000);
}

/** Whether the code already expired. */
export function isCodeExpired(expiresAt: Date, now: Date = new Date()): boolean {
  return expiresAt.getTime() <= now.getTime();
}

/** The moment the pending attempt stops working. */
export function attemptExpiresAt(now: Date = new Date()): Date {
  return new Date(now.getTime() + ATTEMPT_EXPIRATION_HOURS * 60 * 60 * 1000);
}

/**
 * Whether the pending attempt already expired. An expired attempt is not usable:
 * the person starts again from the form and the email is not reserved.
 */
export function isAttemptExpired(expiresAt: Date, now: Date = new Date()): boolean {
  return expiresAt.getTime() <= now.getTime();
}
