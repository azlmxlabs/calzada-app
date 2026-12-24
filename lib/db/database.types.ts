/**
 * The types of the schema of the product.
 *
 * They are the types of the seven tables of the feature and of the three functions of
 * the database, written to match the migrations of supabase/migrations/. When the
 * local stack or the project of the company is available, they are regenerated with
 * the command `npm run db:types`, and this file must not drift from them.
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type PrivateDevelopmentRow = {
  id: string;
  name: string;
  kind: string;
  postal_code: string;
  state: string;
  created_by: string;
  created_at: string;
};

export type PersonRow = {
  id: string;
  name: string;
  email: string;
  email_normalized: string;
  identity_confirmed_at: string;
  created_at: string;
};

export type RoleAssignmentRow = {
  id: string;
  person_id: string;
  private_development_id: string;
  role_key: string;
  assigned_at: string;
  assigned_by: string;
  revoked_at: string | null;
};

export type SessionRow = {
  id: string;
  person_id: string;
  private_development_id: string;
  supabase_session_id: string;
  created_at: string;
  last_seen_at: string;
  expires_at: string;
  revoked_at: string | null;
  ip_hash: string;
  user_agent: string | null;
};

export type RegistrationRow = {
  id: string;
  private_development_name: string;
  private_development_kind: string;
  postal_code: string;
  person_name: string;
  email: string;
  email_hash: string;
  code_hash: string;
  code_expires_at: string;
  attempts: number;
  origin_hash: string;
  password_ciphertext: string;
  created_at: string;
  expires_at: string;
};

export type RateLimitCounterRow = {
  key: string;
  window_start: string;
  count: number;
};

export type AuditLogEntryRow = {
  id: string;
  actor_person_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  occurred_at: string;
  before: Json | null;
  after: Json | null;
};

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: {
      count_attempt: { Args: { p_key: string; p_window_start: string }; Returns: number };
      current_tenant_id: { Args: Record<PropertyKey, never>; Returns: string };
      confirm_registration: {
        Args: {
          p_email_hash: string;
          p_code_hash: string;
          p_person_id: string;
          p_person_name: string;
          p_email: string;
          p_email_normalized: string;
          p_private_development_name: string;
          p_private_development_kind: string;
          p_postal_code: string;
          p_supabase_session_id: string;
          p_ip_hash: string;
          p_user_agent: string | null;
        };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
  app: {
    Tables: {
      private_development: {
        Row: PrivateDevelopmentRow;
        Insert: Partial<PrivateDevelopmentRow> & {
          name: string;
          kind: string;
          postal_code: string;
          created_by: string;
        };
        Update: Partial<PrivateDevelopmentRow>;
        Relationships: [];
      };
      person: {
        Row: PersonRow;
        Insert: Partial<PersonRow> & {
          id: string;
          name: string;
          email: string;
          email_normalized: string;
        };
        Update: Partial<PersonRow>;
        Relationships: [];
      };
      role_assignment: {
        Row: RoleAssignmentRow;
        Insert: Partial<RoleAssignmentRow> & {
          person_id: string;
          private_development_id: string;
          role_key: string;
          assigned_by: string;
        };
        Update: Partial<RoleAssignmentRow>;
        Relationships: [];
      };
      session: {
        Row: SessionRow;
        Insert: Partial<SessionRow> & {
          person_id: string;
          private_development_id: string;
          supabase_session_id: string;
          expires_at: string;
          ip_hash: string;
        };
        Update: Partial<SessionRow>;
        Relationships: [];
      };
      registration: {
        Row: RegistrationRow;
        Insert: Partial<RegistrationRow> & {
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
        Update: Partial<RegistrationRow>;
        Relationships: [];
      };
      rate_limit_counter: {
        Row: RateLimitCounterRow;
        Insert: Partial<RateLimitCounterRow> & { key: string; window_start: string };
        Update: Partial<RateLimitCounterRow>;
        Relationships: [];
      };
      audit_log_entry: {
        Row: AuditLogEntryRow;
        Insert: Partial<AuditLogEntryRow> & { action: string; entity_type: string };
        Update: Partial<AuditLogEntryRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      count_attempt: { Args: { p_key: string; p_window_start: string }; Returns: number };
      current_tenant_id: { Args: Record<PropertyKey, never>; Returns: string };
      confirm_registration: {
        Args: {
          p_email_hash: string;
          p_code_hash: string;
          p_person_id: string;
          p_person_name: string;
          p_email: string;
          p_email_normalized: string;
          p_private_development_name: string;
          p_private_development_kind: string;
          p_postal_code: string;
          p_supabase_session_id: string;
          p_ip_hash: string;
          p_user_agent: string | null;
        };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
