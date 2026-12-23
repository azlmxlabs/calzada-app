import { describe, expect, it } from "vitest";

import { buildAuditEntry, writeAuditEntry } from "@/lib/db/audit";

/**
 * The audit trail. It records who did what, when, and the values that were set.
 * It never records the password, the code, the token of the session or the
 * address of the email.
 */
describe("the audit trail of the registration", () => {
  it("records the actor, the moment, the entity and the values", () => {
    const entry = buildAuditEntry({
      actorPersonId: "e1e0c0de-0000-4000-8000-000000000001",
      action: "private_development.registered",
      entityType: "private_development",
      entityId: "e1e0c0de-0000-4000-8000-000000000002",
      after: { name: "Privada Los Nogales", kind: "private_development", postal_code: "06700" }
    });

    expect(entry.actor_person_id).toBe("e1e0c0de-0000-4000-8000-000000000001");
    expect(entry.action).toBe("private_development.registered");
    expect(entry.entity_type).toBe("private_development");
    expect(entry.entity_id).toBe("e1e0c0de-0000-4000-8000-000000000002");
    expect(entry.after).toEqual({
      name: "Privada Los Nogales",
      kind: "private_development",
      postal_code: "06700"
    });
    expect(Date.parse(entry.occurred_at)).not.toBeNaN();
  });

  it("never records the password, the code, the token or the address of the email", () => {
    const entry = buildAuditEntry({
      actorPersonId: null,
      action: "registration.attempted",
      entityType: "registration",
      after: {
        name: "Privada Los Nogales",
        password: "Privada2026!",
        password_ciphertext: "cipher",
        code: "123456",
        code_hash: "hash",
        token: "a-token",
        access_token: "a-token",
        email: "ana@example.com",
        email_normalized: "ana@example.com",
        email_hash: "hash"
      }
    });

    expect(entry.after).toEqual({ name: "Privada Los Nogales" });
  });

  it("never records those values in the values before the action", () => {
    const entry = buildAuditEntry({
      actorPersonId: null,
      action: "session.created",
      entityType: "session",
      before: { token: "a-token", email: "ana@example.com", expires_at: "2026-12-22" }
    });

    expect(entry.before).toEqual({ expires_at: "2026-12-22" });
  });

  it("writes the entry in the table of the audit", async () => {
    const inserted: Array<{ table: string; row: Record<string, unknown> }> = [];
    const client = {
      from(table: string) {
        return {
          insert(row: Record<string, unknown>) {
            inserted.push({ table, row });
            return Promise.resolve({ data: null, error: null });
          }
        };
      }
    };

    const entry = buildAuditEntry({
      actorPersonId: null,
      action: "registration.attempted",
      entityType: "registration"
    });
    await writeAuditEntry(client, entry);

    expect(inserted).toHaveLength(1);
    expect(inserted[0]?.table).toBe("audit_log_entry");
    expect(inserted[0]?.row.action).toBe("registration.attempted");
  });
});
