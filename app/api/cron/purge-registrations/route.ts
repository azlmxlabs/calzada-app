import { timingSafeEqual } from "node:crypto";

import { createSupabaseRegistrationStore } from "@/features/registration/actions/registration-store";
import { purgeExpired, type PurgeStore } from "@/lib/auth/purge";
import { getServerEnvironment } from "@/lib/config";
import { createServiceClient } from "@/lib/db/service";

/**
 * The scheduled route that purges what expired.
 *
 * It deletes the pending attempts that nobody confirmed and the windows of the
 * counters that are old, so that nothing waits forever and so that the email of
 * a registration that was never confirmed is not reserved (FR-026).
 *
 * The route only answers to the scheduler of the platform, with the secret of the
 * environment, and it is idempotent: running it twice in the same day deletes
 * nothing the second time and answers the same shape.
 */
export const dynamic = "force-dynamic";

/**
 * The secret of the schedule. It is null when the environment is not configured,
 * and then the route answers that it is not authorized.
 */
function secretOf(): string | null {
  try {
    return getServerEnvironment().CRON_SECRET;
  } catch {
    return null;
  }
}

/**
 * Whether the request carries the secret of the schedule. The comparison is
 * constant time, so that the secret cannot be found one character at a time.
 */
function isAuthorized(request: Request): boolean {
  const secret = secretOf();

  if (!secret) {
    return false;
  }

  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);

  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * The purge, with the store it works on, so that it can be checked without a
 * database.
 */
export async function purgeRegistrations(request: Request, store: PurgeStore): Promise<Response> {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, message: "No autorizado." }, { status: 401 });
  }

  const result = await purgeExpired(new Date(), store);

  return Response.json({ ok: true, ...result });
}

/**
 * The route that the scheduler of the platform calls every day.
 */
export async function GET(request: Request): Promise<Response> {
  return purgeRegistrations(request, createSupabaseRegistrationStore(createServiceClient()));
}

/**
 * The same route for a call that comes from the schedule of the hosting, which
 * asks with POST.
 */
export async function POST(request: Request): Promise<Response> {
  return purgeRegistrations(request, createSupabaseRegistrationStore(createServiceClient()));
}
