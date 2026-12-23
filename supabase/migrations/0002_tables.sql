-- 0002 - The seven tables of the feature.
--
-- The names of the columns and their rules are the ones of data-model.md. Every
-- table turns on the isolation in the next migration, and every table that
-- belongs to a private development carries the identifier of that home.
--
-- The order of the tables follows the references between them: the person comes
-- first, because the home and the role point at it.

create extension if not exists pgcrypto;

-- The person is the account of the platform: its identifier is the one of the
-- authentication service, so that the policies can compare it with auth.uid().
create table app.person (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 120),
  email text not null,
  email_normalized text not null unique,
  identity_confirmed_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- The private development is the tenant of the product.
create table app.private_development (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  kind text not null check (kind in ('private_development', 'apartment_building')),
  postal_code char(5) not null check (postal_code ~ '^[0-9]{5}$'),
  state text not null default 'active' check (state = 'active'),
  created_by uuid not null references app.person (id),
  created_at timestamptz not null default now()
);

-- The link between a person and a role. The revocation never deletes the row,
-- because the audit needs the history.
create table app.role_assignment (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references app.person (id),
  private_development_id uuid not null references app.private_development (id),
  role_key text not null check (role_key = 'administrator'),
  assigned_at timestamptz not null default now(),
  assigned_by uuid not null references app.person (id),
  revoked_at timestamptz,
  unique (person_id, private_development_id, role_key)
);

-- The session of the person: the token belongs to the platform and never touches
-- this table, which holds the tenant and the moments of the session.
create table app.session (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references app.person (id),
  private_development_id uuid not null references app.private_development (id),
  supabase_session_id text not null unique,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz,
  ip_hash text not null,
  user_agent text
);

create index session_person_id_idx on app.session (person_id);
create index session_private_development_id_idx on app.session (private_development_id);

-- The pending attempt. It exists only until the code is confirmed or until it
-- expires, and while it exists the email it states is not reserved.
create table app.registration (
  id uuid primary key default gen_random_uuid(),
  private_development_name text not null check (char_length(private_development_name) between 1 and 120),
  private_development_kind text not null check (private_development_kind in ('private_development', 'apartment_building')),
  postal_code char(5) not null check (postal_code ~ '^[0-9]{5}$'),
  person_name text not null check (char_length(person_name) between 1 and 120),
  email text not null,
  email_hash text not null,
  code_hash text not null,
  code_expires_at timestamptz not null,
  attempts integer not null default 0,
  origin_hash text not null,
  password_ciphertext text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index registration_email_hash_idx on app.registration (email_hash);
create index registration_expires_at_idx on app.registration (expires_at);

-- The counting of the attempts, by the hash of the origin and by the hash of
-- the email, so that the address never has to be compared in the clear.
create table app.rate_limit_counter (
  key text primary key,
  window_start timestamptz not null,
  count integer not null default 0
);

-- The record of the privileged actions. It never holds the password, the code,
-- the token of the session or the address of the email.
create table app.audit_log_entry (
  id uuid primary key default gen_random_uuid(),
  actor_person_id uuid references app.person (id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  occurred_at timestamptz not null default now(),
  before jsonb,
  after jsonb
);

create index audit_log_entry_actor_person_id_idx on app.audit_log_entry (actor_person_id);
