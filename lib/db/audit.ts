/**
 * The audit trail of the privileged actions.
 *
 * The constitution asks every privileged action to be recorded with the actor, the
 * moment, the affected entity and the values that were set. The trail never holds
 * the password, the code, the token of the session or the address of the email.
 */

export interface AuditEntryInput {
  /** The person that did the action. Null for the actions that happen before the person exists. */
  actorPersonId?: string | null;
  /** The name of the action, for example `private_development.registered`. */
  action: string;
  /** The kind of the record that was touched. */
  entityType: string;
  /** The record that was touched. */
  entityId?: string | null;
  /** The values before the action. */
  before?: Record<string, unknown> | null;
  /** The values that were set. */
  after?: Record<string, unknown> | null;
}

export interface AuditEntry {
  actor_person_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  occurred_at: string;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
}

/**
 * The values that never reach the trail. The comparison is by name, so that a field
 * like `postal_code` is not confused with the code of the confirmation.
 */
const FORBIDDEN_VALUES = new Set([
  "password",
  "password_ciphertext",
  "contrasena",
  "contraseña",
  "code",
  "code_hash",
  "verification_code",
  "token",
  "access_token",
  "refresh_token",
  "session_token",
  "secret",
  "email",
  "email_normalized",
  "email_hash",
  "origin_hash"
]);

function withoutForbiddenValues(
  values: Record<string, unknown> | null | undefined
): Record<string, unknown> | null {
  if (!values) {
    return null;
  }

  const kept: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(values)) {
    if (!FORBIDDEN_VALUES.has(key.toLowerCase())) {
      kept[key] = value;
    }
  }

  return kept;
}

/**
 * Builds the entry of the trail. The moment is the one of the call, and the values
 * are filtered before they are written.
 */
export function buildAuditEntry(input: AuditEntryInput, now: Date = new Date()): AuditEntry {
  return {
    actor_person_id: input.actorPersonId ?? null,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    occurred_at: now.toISOString(),
    before: withoutForbiddenValues(input.before),
    after: withoutForbiddenValues(input.after)
  };
}

/** The client that writes the trail. It is the client of the server. */
export interface AuditWriter {
  from(table: string): {
    insert(
      row: Record<string, unknown>
    ): PromiseLike<{ data: unknown; error: { message: string } | null }>;
  };
}

/**
 * Writes the entry in the table of the audit. A failure is not swallowed: it is
 * raised, because a privileged action that is not recorded is a broken rule.
 */
export async function writeAuditEntry(client: AuditWriter, entry: AuditEntry): Promise<void> {
  const { error } = await client.from("audit_log_entry").insert({
    actor_person_id: entry.actor_person_id,
    action: entry.action,
    entity_type: entry.entity_type,
    entity_id: entry.entity_id,
    occurred_at: entry.occurred_at,
    before: entry.before,
    after: entry.after
  });

  if (error) {
    throw new Error(`No se pudo escribir la entrada de auditoría: ${error.message}`);
  }
}
