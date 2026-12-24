import type { SupabaseClient } from "@supabase/supabase-js";

import type { CookieStore } from "@/lib/auth/session";
import type { Database } from "@/lib/db/database.types";
import type { EmailProvider } from "@/lib/email/provider";

/**
 * The way the feature of the registration reaches the platform.
 *
 * The actions of the server never talk to the client of the database or to the
 * authentication service directly: they ask this store, so that the rules of the
 * flow can be checked without a database and so that the store is the only place
 * that knows the tables and the keys.
 */

/** The pending attempt, as it is written in the table of the attempt. */
export interface PendingAttempt {
  privateDevelopmentName: string;
  privateDevelopmentKind: string;
  postalCode: string;
  personName: string;
  email: string;
  emailHash: string;
  codeHash: string;
  codeExpiresAt: Date;
  originHash: string;
  passwordCiphertext: string;
  expiresAt: Date;
}

/** What the function of the confirmation needs to write the whole registration. */
export interface ConfirmationInput {
  emailHash: string;
  codeHash: string;
  personId: string;
  personName: string;
  email: string;
  emailNormalized: string;
  privateDevelopmentName: string;
  privateDevelopmentKind: string;
  postalCode: string;
  supabaseSessionId: string;
  ipHash: string;
  userAgent: string | null;
}

export interface RegistrationStore {
  /** Whether the address already belongs to a person of the platform. */
  emailExists(normalizedEmail: string): Promise<boolean>;
  /** Creates the pending attempt and answers its identifier. */
  createAttempt(attempt: PendingAttempt): Promise<string>;
  /** Deletes the pending attempt. */
  deleteAttempt(id: string): Promise<void>;
  /** Increases the counter of a key and answers the count of the window. */
  countAttempt(key: string, windowStart: Date): Promise<number>;
  /** The pending attempt of that address and that code, when it is there. */
  findAttempt(emailHash: string, codeHash: string): Promise<PendingAttempt | null>;
  /** Creates the account of the person, with the identity already confirmed. */
  createConfirmedAccount(email: string, password: string): Promise<string>;
  /** Deletes the account of the person. */
  deleteAccount(accountId: string): Promise<void>;
  /** Writes the whole registration in one transaction and answers the home. */
  confirmRegistration(input: ConfirmationInput): Promise<string>;
}

/**
 * Everything the actions of the registration need from the outside: the platform,
 * the provider of the email, the cookies of the request, the origin of the attempt
 * and the secret of the environment.
 */
export interface RegistrationContext {
  store: RegistrationStore;
  email: EmailProvider;
  cookies: CookieStore;
  /** The address of the client, or null when the request carries none. */
  origin: string | null;
  /** The agent of the browser, for the audit of the session. */
  userAgent: string | null;
  /** The secret that signs the cookie, hashes the address and protects the password. */
  secret: string;
  /** Signs the person in, with the cookie of the platform, and answers the session. */
  signIn(email: string, password: string): Promise<string | null>;
  /** Closes the session of the person. */
  signOut(): Promise<void>;
  /** The moment of the call. */
  now(): Date;
}

/** The answer of a table of the platform, with the data without a shape. */
interface TableAnswer {
  data: unknown;
  error: { message: string } | null;
}

/** The chain of filters of a table of the platform. */
interface TableFilter {
  eq(column: string, value: string): TableFilter;
  limit(count: number): TableFilter;
  maybeSingle(): PromiseLike<TableAnswer>;
}

/** The table of the platform, with the shape that the store needs. */
interface Table {
  insert(row: Record<string, unknown>): {
    select(columns: string): { single(): PromiseLike<TableAnswer> };
  };
  select(columns: string): TableFilter;
  delete(): { eq(column: string, value: string): PromiseLike<TableAnswer> };
}

/**
 * The table of the platform, without the shape of the generated types: the store
 * reads the rows it knows and casts them at the boundary.
 */
function tableOf(client: SupabaseClient<Database>, name: string): Table {
  return client.from(name) as unknown as Table;
}

/**
 * The store that talks to the platform: the tables with the key of service and the
 * accounts with the administrative interface of the platform.
 */
export function createSupabaseRegistrationStore(
  client: SupabaseClient<Database>
): RegistrationStore {
  return {
    async emailExists(normalizedEmail: string): Promise<boolean> {
      const { data, error } = await tableOf(client, "person")
        .select("id")
        .eq("email_normalized", normalizedEmail)
        .maybeSingle();

      if (error) {
        throw new Error(`No se pudo revisar el correo: ${error.message}`);
      }

      return data !== null;
    },

    async createAttempt(attempt: PendingAttempt): Promise<string> {
      const { data, error } = await tableOf(client, "registration")
        .insert({
          private_development_name: attempt.privateDevelopmentName,
          private_development_kind: attempt.privateDevelopmentKind,
          postal_code: attempt.postalCode,
          person_name: attempt.personName,
          email: attempt.email,
          email_hash: attempt.emailHash,
          code_hash: attempt.codeHash,
          code_expires_at: attempt.codeExpiresAt.toISOString(),
          origin_hash: attempt.originHash,
          password_ciphertext: attempt.passwordCiphertext,
          expires_at: attempt.expiresAt.toISOString()
        })
        .select("id")
        .single();

      const row = data as { id?: string } | null;

      if (error || !row?.id) {
        throw new Error(
          `No se pudo crear el intento pendiente: ${error?.message ?? "sin identificador"}`
        );
      }

      return row.id;
    },

    async deleteAttempt(id: string): Promise<void> {
      const { error } = await tableOf(client, "registration").delete().eq("id", id);

      if (error) {
        throw new Error(`No se pudo borrar el intento pendiente: ${error.message}`);
      }
    },

    async countAttempt(key: string, windowStart: Date): Promise<number> {
      const { data, error } = await client.rpc("count_attempt", {
        p_key: key,
        p_window_start: windowStart.toISOString()
      });

      if (error) {
        throw new Error(`No se pudo contar el intento: ${error.message}`);
      }

      return data as number;
    },

    async findAttempt(emailHash: string, codeHash: string): Promise<PendingAttempt | null> {
      const { data, error } = await tableOf(client, "registration")
        .select("*")
        .eq("email_hash", emailHash)
        .eq("code_hash", codeHash)
        .maybeSingle();

      if (error) {
        throw new Error(`No se pudo leer el intento pendiente: ${error.message}`);
      }

      if (!data) {
        return null;
      }

      const row = data as {
        private_development_name: string;
        private_development_kind: string;
        postal_code: string;
        person_name: string;
        email: string;
        email_hash: string;
        code_hash: string;
        code_expires_at: string;
        origin_hash: string;
        password_ciphertext: string;
        expires_at: string;
      };

      return {
        privateDevelopmentName: row.private_development_name,
        privateDevelopmentKind: row.private_development_kind,
        postalCode: row.postal_code,
        personName: row.person_name,
        email: row.email,
        emailHash: row.email_hash,
        codeHash: row.code_hash,
        codeExpiresAt: new Date(row.code_expires_at),
        originHash: row.origin_hash,
        passwordCiphertext: row.password_ciphertext,
        expiresAt: new Date(row.expires_at)
      };
    },

    async createConfirmedAccount(email: string, password: string): Promise<string> {
      const { data, error } = await client.auth.admin.createUser({
        email,
        password,
        email_confirm: true
      });

      if (error || !data.user) {
        throw new Error(error?.message ?? "No se pudo crear la cuenta de la persona.");
      }

      return data.user.id;
    },

    async deleteAccount(accountId: string): Promise<void> {
      const { error } = await client.auth.admin.deleteUser(accountId);

      if (error) {
        throw new Error(`No se pudo borrar la cuenta de la persona: ${error.message}`);
      }
    },

    async confirmRegistration(input: ConfirmationInput): Promise<string> {
      const { data, error } = await client.rpc("confirm_registration", {
        p_email_hash: input.emailHash,
        p_code_hash: input.codeHash,
        p_person_id: input.personId,
        p_person_name: input.personName,
        p_email: input.email,
        p_email_normalized: input.emailNormalized,
        p_private_development_name: input.privateDevelopmentName,
        p_private_development_kind: input.privateDevelopmentKind,
        p_postal_code: input.postalCode,
        p_supabase_session_id: input.supabaseSessionId,
        p_ip_hash: input.ipHash,
        p_user_agent: input.userAgent
      });

      const home = data as string | null;

      if (error || !home) {
        throw new Error(error?.message ?? "No se pudo escribir la privada.");
      }

      return home;
    }
  };
}
