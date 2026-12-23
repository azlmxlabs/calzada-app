import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/db/database.types";

/**
 * The tenant of the session.
 *
 * The tenant is not part of the token of the platform, because a person can belong
 * to more than one home. It lives in the row of the session, and it is read from
 * there: the person and the home of the session, and nothing else.
 */
export interface SessionTenant {
  personId: string;
  privateDevelopmentId: string;
}

/**
 * Reads the tenant of the caller. It returns null when there is no session, when it
 * was revoked or when it expired: in those cases the caller sees nothing.
 */
export async function resolveTenant(
  client: SupabaseClient<Database>
): Promise<SessionTenant | null> {
  const { data, error } = await client.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  const { data: rows, error: rowsError } = await client
    .from("session")
    .select("private_development_id")
    .eq("person_id", data.user.id)
    .is("revoked_at", null)
    .gt("expires_at", new Date().toISOString())
    .limit(1);

  const row = rows?.[0] as { private_development_id: string } | undefined;

  if (rowsError || !row) {
    return null;
  }

  return {
    personId: data.user.id,
    privateDevelopmentId: row.private_development_id
  };
}
