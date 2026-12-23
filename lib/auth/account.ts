import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/db/database.types";

/**
 * The account of the person in the platform of the identity.
 *
 * The account is created at the confirmation, from the server, with the identity
 * already confirmed, because the code proved that the person controls the email. A
 * registration that nobody confirms never reserves the email.
 */

/** The error of the creation of the account. */
export class AccountCreationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AccountCreationError";
  }
}

export interface ConfirmedAccount {
  /** The identifier of the account, which is the identifier of the person. */
  id: string;
  /** The address of the account. */
  email: string;
}

/**
 * Creates the account of the person with the identity already confirmed. It is the
 * administrative interface of the platform, and it lives only in the server.
 */
export async function createConfirmedAccount(
  client: SupabaseClient<Database>,
  input: { email: string; password: string }
): Promise<ConfirmedAccount> {
  const { data, error } = await client.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: true
  });

  if (error || !data.user) {
    throw new AccountCreationError(error?.message ?? "No se pudo crear la cuenta de la persona.");
  }

  return { id: data.user.id, email: data.user.email ?? input.email };
}

/**
 * Deletes the account. It is the way the product undoes the creation of the account
 * when the write of the private development fails, so that nothing is left behind
 * and the email is not reserved.
 */
export async function deleteAccount(
  client: SupabaseClient<Database>,
  accountId: string
): Promise<void> {
  const { error } = await client.auth.admin.deleteUser(accountId);

  if (error) {
    throw new AccountCreationError(`No se pudo borrar la cuenta de la persona: ${error.message}`);
  }
}
