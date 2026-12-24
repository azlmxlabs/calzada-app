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
 *
 * The limit of the origin is generous, because the mobile networks of the country
 * share the address of many people, and the limit of the email is the strict one:
 * the email is what an attacker has to change, and the origin is what it cannot.
 */

export const ATTEMPT_WINDOW_MINUTES = 60;
export const ORIGIN_ATTEMPT_LIMIT = 20;
export const EMAIL_ATTEMPT_LIMIT = 5;

/** The counter of the attempts. The database increases it and returns the count. */
export interface AttemptCounter {
  increment(key: string, windowStart: Date): Promise<number>;
}

export type AttemptLimitReason = "too_many_attempts";

export interface AttemptLimitResult {
  allowed: boolean;
  reason?: AttemptLimitReason;
}

/** The headers of the request, as the platform hands them to a route. */
export interface HeaderReader {
  get(name: string): string | null;
}

/**
 * The address of the client. The hosting sets it in `x-real-ip`; when that header
 * is not there, the first address of `x-forwarded-for` is the client and the rest
 * are the proxies that followed it.
 */
export function readOriginAddress(headers: HeaderReader): string | null {
  const real = headers.get("x-real-ip")?.trim();

  if (real) {
    return normalizeAddress(real);
  }

  const forwarded = headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();

  return first ? normalizeAddress(first) : null;
}

/**
 * The address without the port and in lower case, so that the same client always
 * hashes to the same key.
 */
export function normalizeAddress(address: string): string {
  const trimmed = address.trim().toLowerCase();
  const bracketed =
    trimmed.startsWith("[") && trimmed.includes("]")
      ? trimmed.slice(1, trimmed.indexOf("]"))
      : trimmed;

  return bracketed.replace(/^(\d{1,3}(?:\.\d{1,3}){3}):\d+$/, "$1");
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
 * The limit of the accounts confirmed by one origin. It is a weekly one, because
 * the limit is generous: the mobile networks of the country share the address of
 * many people, and an administration registers several private developments from
 * the same office (FR-029).
 */
export const ACCOUNT_CREATION_LIMIT = 10;
export const ACCOUNT_CREATION_WINDOW_DAYS = 7;

/**
 * How long a window of the counters is kept. The window of the week is the longest
 * one, so seven days are enough for every counter of the feature.
 */
export const COUNTER_RETENTION_DAYS = 7;

/** The key of the counter of the accounts confirmed by an origin. */
export function accountCreationCounterKey(originHash: string): string {
  return `account:${originHash}`;
}

/** The beginning of the window of a week: the Monday, at midnight. */
export function weekStartOf(now: Date = new Date()): Date {
  const start = new Date(now);
  const daysFromMonday = (start.getUTCDay() + 6) % 7;

  start.setUTCDate(start.getUTCDate() - daysFromMonday);
  start.setUTCHours(0, 0, 0, 0);

  return start;
}

/**
 * Counts the account confirmed by the origin and says whether the registration can
 * continue. The reason is the same one of every other refusal.
 */
export async function checkAccountCreationLimits(
  counter: AttemptCounter,
  input: { originHash: string; now?: Date }
): Promise<AttemptLimitResult> {
  const windowStart = weekStartOf(input.now ?? new Date());
  const count = await counter.increment(accountCreationCounterKey(input.originHash), windowStart);

  if (count > ACCOUNT_CREATION_LIMIT) {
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
