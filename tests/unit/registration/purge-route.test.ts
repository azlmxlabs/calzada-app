import { describe, expect, it } from "vitest";

import type { PurgeStore } from "@/lib/auth/purge";

/**
 * The scheduled route that purges what expired.
 *
 * It only answers to the scheduler of the platform, with the secret of the
 * environment, and it answers the same shape every time it runs.
 */
const SECRET = "the-secret-of-the-schedule";

process.env.CRON_SECRET = SECRET;
process.env.NEXT_PUBLIC_SUPABASE_URL = "https://project.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "a".repeat(40);
process.env.SUPABASE_SERVICE_ROLE_KEY = "b".repeat(40);
process.env.SUPABASE_PROJECT_REF = "projectref";
process.env.PASSWORD_CIPHER_KEY = "c".repeat(40);
process.env.RESEND_API_KEY = "d".repeat(30);
process.env.EMAIL_FROM = "hola@example.com";

const { purgeRegistrations } = await import("@/app/api/cron/purge-registrations/route");

function storeOf(attempts: number, counters: number): PurgeStore {
  return {
    async deleteExpiredAttempts() {
      return attempts;
    },
    async deleteOldCounters() {
      return counters;
    }
  };
}

describe("the route that purges what expired", () => {
  it("does not answer to a request without the secret", async () => {
    const request = new Request("http://localhost/api/cron/purge-registrations");

    const response = await purgeRegistrations(request, storeOf(0, 0));

    expect(response.status).toBe(401);
  });

  it("does not answer to a request with a wrong secret", async () => {
    const request = new Request("http://localhost/api/cron/purge-registrations", {
      headers: { authorization: "Bearer another-secret" }
    });

    const response = await purgeRegistrations(request, storeOf(0, 0));

    expect(response.status).toBe(401);
  });

  it("answers what it deleted when the request carries the secret", async () => {
    const request = new Request("http://localhost/api/cron/purge-registrations", {
      headers: { authorization: `Bearer ${SECRET}` }
    });

    const response = await purgeRegistrations(request, storeOf(3, 7));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true, attempts: 3, counters: 7 });
  });

  it("answers the same shape when it runs again and finds nothing to delete", async () => {
    const request = new Request("http://localhost/api/cron/purge-registrations", {
      headers: { authorization: `Bearer ${SECRET}` }
    });

    const response = await purgeRegistrations(request, storeOf(0, 0));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true, attempts: 0, counters: 0 });
  });
});
