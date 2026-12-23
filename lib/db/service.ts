import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { getServerEnvironment } from "@/lib/config";
import type { Database } from "@/lib/db/database.types";

/**
 * The client with the key of service.
 *
 * It lives only in the server, and it is the one that writes the pending attempt and
 * the counters of the limits, because those two tables have no policy for a visitor.
 * It never reaches the browser.
 */
export function createServiceClient(): SupabaseClient<Database> {
  const environment = getServerEnvironment();

  return createClient<Database>(
    environment.NEXT_PUBLIC_SUPABASE_URL,
    environment.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    }
  );
}
