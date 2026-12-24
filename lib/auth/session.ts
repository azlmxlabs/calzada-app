import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * The session and the cookie of the pending attempt.
 *
 * The session itself belongs to the platform: it is a cookie that only the server
 * reads, renewed and revoked by the platform. The row of the product records the
 * tenant of that session and the moments of its life.
 *
 * The cookie of the attempt remembers the address of the attempt, so that the
 * confirmation screen can send the code again without asking for it and the address
 * never travels in the address of the page. It carries no access and no session,
 * and it is signed, so that it cannot be changed from the browser.
 */

export const ATTEMPT_COOKIE_NAME = "calzada_registration_attempt";

/** The cookie of the attempt lives as long as the attempt itself: twenty-four hours. */
export const ATTEMPT_COOKIE_MAX_AGE_SECONDS = 24 * 60 * 60;

/**
 * Signs the address of the attempt. The signature is bound to the secret of the
 * environment, so the address cannot be changed from the browser.
 */
export function signAttempt(email: string, secret: string): string {
  const payload = Buffer.from(email, "utf8").toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");

  return `${payload}.${signature}`;
}

/**
 * Reads the address of a signed cookie. It returns null when the cookie is missing,
 * when it was changed or when the signature does not match: the answer is the same
 * in the three cases, so that it never says anything about the address.
 */
export function readAttempt(signed: string | undefined | null, secret: string): string | null {
  if (!signed) {
    return null;
  }

  const [payload, signature] = signed.split(".");

  if (!payload || !signature) {
    return null;
  }

  const expected = Buffer.from(
    createHmac("sha256", secret).update(payload).digest("base64url"),
    "base64url"
  );
  const given = Buffer.from(signature, "base64url");

  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return null;
  }

  return Buffer.from(payload, "base64url").toString("utf8");
}

/** The cookies of the request, as the platform hands them to a route. */
export interface CookieStore {
  get(name: string): { value: string } | undefined;
  set(name: string, value: string, options: Record<string, unknown>): void;
  delete(name: string): void;
}

/**
 * Writes the cookie of the attempt. It is signed, it is not readable by the scripts
 * of the page and it is only sent to the routes of the registration.
 */
export function setAttemptCookie(cookies: CookieStore, email: string, secret: string): void {
  cookies.set(ATTEMPT_COOKIE_NAME, signAttempt(email, secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/registro",
    maxAge: ATTEMPT_COOKIE_MAX_AGE_SECONDS
  });
}

/**
 * Reads the cookie of the attempt. It returns null when it is missing or when the
 * signature does not match.
 */
export function readAttemptCookie(cookies: CookieStore, secret: string): string | null {
  return readAttempt(cookies.get(ATTEMPT_COOKIE_NAME)?.value, secret);
}

/**
 * Deletes the cookie of the attempt, when the registration finished and when it was
 * abandoned.
 */
export function clearAttemptCookie(cookies: CookieStore): void {
  cookies.delete(ATTEMPT_COOKIE_NAME);
}

/**
 * The identifier of the session of the platform. It is a claim of the token of
 * access, and the row of the session of the product records it, so that the session
 * can be revoked by the platform.
 */
export function sessionIdOf(accessToken: string): string | null {
  const parts = accessToken.split(".");

  if (parts.length !== 3) {
    return null;
  }

  try {
    const claims = JSON.parse(Buffer.from(parts[1] ?? "", "base64url").toString("utf8")) as {
      session_id?: string;
    };

    return claims.session_id ?? null;
  } catch {
    return null;
  }
}
