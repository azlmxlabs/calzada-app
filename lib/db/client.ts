import {
  createBrowserClient as createSupabaseBrowserClient,
  createServerClient
} from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getServerEnvironment } from "@/lib/config";
import type { Database } from "@/lib/db/database.types";

/**
 * The client of a request that carries a session.
 *
 * It presents the token of the session, so that the policies of the isolation apply
 * to it as they apply to any client: the person sees its own home and nothing else.
 * The cookie of the session belongs to the platform and this module never reads it.
 */
export async function createRequestClient(): Promise<SupabaseClient<Database>> {
  const environment = getServerEnvironment();
  const cookieStore = await cookies();

  return createServerClient<Database>(
    environment.NEXT_PUBLIC_SUPABASE_URL,
    environment.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // The cookie cannot be written from a component of the server: the
            // session is renewed by the platform when the request answers.
          }
        }
      }
    }
  );
}

/**
 * The client of the browser. It carries the session of the person and nothing else:
 * it never holds the key of service, and it never writes a table of the product.
 */
export function createBrowserClient(): SupabaseClient<Database> {
  const environment = getServerEnvironment();

  return createSupabaseBrowserClient<Database>(
    environment.NEXT_PUBLIC_SUPABASE_URL,
    environment.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
