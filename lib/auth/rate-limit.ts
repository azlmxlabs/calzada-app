import { createHmac } from "node:crypto";

import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/db/database.types";

/**
 * The limit of the attempts of the registration.
 *
 * The counter lives in the database and it is increased with one atomic statement,
 * so that two requests at the same time cannot lose a count. The counter is of the
 * hash of the origin and of the hash of the email, never of the address itself, and
 * the answer is the same in both cases: it never says whether an email is
 * registered (FR-007, FR-021).
 */

export const ATTEMPT_WINDOW_MINUTES = 60;
export const ORIGIN_ATTEMPT_LIMIT = 5;
export const EMAIL_ATTEMPT_LIMIT = 3;

/** The counter of the attempts. The database increases it and returns the count. */
export interface AttemptCounter {
  increment(key: string, windowStart: Date): Promise<number>;
}

export type AttemptLimitReason = "too_many_attempts";

export interface AttemptLimitResult {
  allowed: boolean;
  reason?: AttemptLimitReason;
}

/** The hash of the value that is counted. The address never touches the table. */
export function hashForCounter(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("hex");
}

/** The key of the counter of the origin. */
export function originCounterKey(originHash: string): string {
  return `origin:${originHash}`;
}

/** The key of the counter of the email. */
export function emailCounterKey(emailHash: string): string {
  return `email:${emailHash}`;
}

/** The beginning of the window: the top of the hour. */
export function windowStartOf(now: Date = new Date()): Date {
  const start = new Date(now);
  start.setUTCMinutes(0, 0, 0);
  return start;
}

/**
 * Counts the attempt of the origin and of the email and says whether the
 * registration can continue. The reason is the same when the limit that was passed
 * is the one of the origin and when it is the one of the email.
 */
export async function checkAttemptLimits(
  counter: AttemptCounter,
  input: { originHash: string; emailHash: string; now?: Date }
): Promise<AttemptLimitResult> {
  const windowStart = windowStartOf(input.now ?? new Date());
  const originCount = await counter.increment(originCounterKey(input.originHash), windowStart);
  const emailCount = await counter.increment(emailCounterKey(input.emailHash), windowStart);

  if (originCount > ORIGIN_ATTEMPT_LIMIT || emailCount > EMAIL_ATTEMPT_LIMIT) {
    return { allowed: false, reason: "too_many_attempts" };
  }

  return { allowed: true };
}

/**
 * The counter of the database. It is increased with one atomic statement, the
 * function app.count_attempt, so that two requests at the same time cannot lose a
 * count. The key of service is the one that reaches it, because no visitor writes
 * the table of the counters.
 */
export function createAttemptCounter(client: SupabaseClient<Database>): AttemptCounter {
  return {
    async increment(key: string, windowStart: Date): Promise<number> {
      const { data, error } = await client.rpc("count_attempt", {
        p_key: key,
        p_window_start: windowStart.toISOString()
      });

      if (error) {
        throw new Error(`No se pudo contar el intento: ${error.message}`);
      }

      return data as number;
    }
  };
}
