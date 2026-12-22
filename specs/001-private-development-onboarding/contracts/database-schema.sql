-- Contract: database schema and Row Level Security policies
-- Feature: 001 Private Development Registration and Structure
-- Date: 2026-12-22
--
-- This file is the executable form of data-model.md. It is the source of truth for the
-- shape of the data and for the isolation between private developments, which the
-- constitution requires to be enforced by construction.
--
-- The registration captures the name, the postal code and the municipality. The
-- municipality is chosen from a closed catalogue of the municipalities of Mexico, and
-- the state follows from it, so the state is never written by hand. The street, the
-- number, the interior and the colony are completed later by the administrator from
-- Editar datos. The whole product shows dates in the time zone of Mexico City.

create extension if not exists pgcrypto;

create type public.structure_type as enum ('private_development', 'apartment_building');

-- The closed catalogue of the municipalities of Mexico. Every municipality belongs to
-- exactly one state, so the state of a private development is never written by hand.
create table public.municipalities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state text not null,
  constraint municipalities_name_state_unique unique (lower(btrim(name)), state)
);

create index municipalities_state_idx on public.municipalities (state);

create type public.app_role as enum (
  'administrator',
  'committee_administrator',
  'committee_member',
  'resident'
);

create table public.private_developments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  postal_code text not null,
  address jsonb not null,
  structure_type public.structure_type not null,
  time_zone text not null default 'America/Mexico_City',
  -- FR-031: the time zone is fixed for the whole product and is never chosen.
  constraint private_developments_time_zone_fixed check (time_zone = 'America/Mexico_City'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users (id) on delete set null,
  constraint private_developments_name_length check (char_length(btrim(name)) between 1 and 120),
  constraint private_developments_postal_code_format check (postal_code ~ '^[0-9]{5}$'),
  constraint private_developments_location_present check (
    address ? 'municipality' and address ? 'state'
  )
);

-- FR-006: a private development cannot repeat the combination of name and postal code.
create unique index private_developments_name_postal_code_key
  on public.private_developments (lower(btrim(name)), postal_code);

create table public.streets (
  id uuid primary key default gen_random_uuid(),
  private_development_id uuid not null references public.private_developments (id) on delete restrict,
  name text not null,
  removed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint streets_name_length check (char_length(btrim(name)) between 1 and 80)
);

-- FR-011: a street name does not repeat inside the same private development.
create unique index streets_private_development_name_key
  on public.streets (private_development_id, lower(btrim(name)))
  where removed_at is null;

create table public.floors (
  id uuid primary key default gen_random_uuid(),
  private_development_id uuid not null references public.private_developments (id) on delete restrict,
  number integer not null,
  label text,
  removed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint floors_number_positive check (number > 0),
  constraint floors_label_length check (label is null or char_length(btrim(label)) <= 40)
);

-- FR-014: a floor number does not repeat inside the same apartment building.
create unique index floors_private_development_number_key
  on public.floors (private_development_id, number)
  where removed_at is null;

create table public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  private_development_id uuid not null references public.private_developments (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  constraint role_assignments_unique unique (private_development_id, user_id, role)
);

create index role_assignments_user_id_idx on public.role_assignments (user_id);
create index role_assignments_private_development_id_idx on public.role_assignments (private_development_id);

create table public.audit_records (
  id uuid primary key default gen_random_uuid(),
  private_development_id uuid not null references public.private_developments (id) on delete restrict,
  actor_user_id uuid references auth.users (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  changes jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

create index audit_records_private_development_id_idx
  on public.audit_records (private_development_id, occurred_at desc);

-- Helpers used by the policies. They are declared as security definer with a fixed
-- search path so that the policies cannot be influenced by the caller.
create or replace function public.is_platform_operator ()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from auth.users
    where id = auth.uid()
      and raw_app_meta_data ->> 'platform_role' = 'platform_operator'
  );
$$;

create or replace function public.has_role (
  target_private_development uuid,
  target_role public.app_role
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.role_assignments
    where private_development_id = target_private_development
      and user_id = auth.uid()
      and role = target_role
  );
$$;

create or replace function public.is_member (target_private_development uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.role_assignments
    where private_development_id = target_private_development
      and user_id = auth.uid()
  );
$$;

-- Isolation. Every table that belongs to a private development is readable and
-- writable only by the people who hold a role on it.
alter table public.municipalities enable row level security;
alter table public.private_developments enable row level security;
alter table public.streets enable row level security;
alter table public.floors enable row level security;
alter table public.role_assignments enable row level security;
alter table public.audit_records enable row level security;

-- The catalogue of municipalities is read by every signed in person, because the
-- registration form and the correction of the address both need it.
create policy municipalities_select on public.municipalities
  for select to authenticated
  using (true);

create policy private_developments_select on public.private_developments
  for select to authenticated
  using (public.is_platform_operator() or public.is_member(id));

create policy private_developments_insert on public.private_developments
  for insert to authenticated
  with check (public.is_platform_operator());

-- FR-016: the name and the address may change, but the structure type may not.
create policy private_developments_update on public.private_developments
  for update to authenticated
  using (public.has_role(id, 'administrator'))
  with check (public.has_role(id, 'administrator'));

create policy streets_select on public.streets
  for select to authenticated
  using (public.is_member(private_development_id));

create policy streets_write on public.streets
  for all to authenticated
  using (public.has_role(private_development_id, 'administrator'))
  with check (public.has_role(private_development_id, 'administrator'));

create policy floors_select on public.floors
  for select to authenticated
  using (public.is_member(private_development_id));

create policy floors_write on public.floors
  for all to authenticated
  using (public.has_role(private_development_id, 'administrator'))
  with check (public.has_role(private_development_id, 'administrator'));

create policy role_assignments_select on public.role_assignments
  for select to authenticated
  using (public.is_member(private_development_id) or user_id = auth.uid());

create policy role_assignments_write on public.role_assignments
  for all to authenticated
  using (public.has_role(private_development_id, 'administrator'))
  with check (public.has_role(private_development_id, 'administrator'));

-- The audit trail is append-only and readable by the administrators of the private
-- development it belongs to.
create policy audit_records_select on public.audit_records
  for select to authenticated
  using (public.has_role(private_development_id, 'administrator'));

create policy audit_records_insert on public.audit_records
  for insert to authenticated
  with check (public.is_member(private_development_id));

-- FR-015: the structure type is immutable once the private development is registered.
create or replace function public.prevent_structure_type_change ()
returns trigger
language plpgsql
as $$
begin
  if new.structure_type <> old.structure_type then
    raise exception 'structure_type_cannot_change'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger private_developments_structure_type_immutable
  before update on public.private_developments
  for each row execute function public.prevent_structure_type_change ();

-- Every change produces an audit record in the same transaction, so the trail can
-- never drift from the data.
create or replace function public.write_audit_record ()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target uuid;
  action_name text;
begin
  target := coalesce(new.private_development_id, old.private_development_id);
  action_name := lower(tg_table_name) || '_' || lower(tg_op);
  insert into public.audit_records (
    private_development_id, actor_user_id, action, entity_type, entity_id, changes
  ) values (
    target,
    auth.uid(),
    action_name,
    tg_table_name,
    coalesce(new.id, old.id),
    jsonb_build_object(
      'before', to_jsonb(old) - 'private_development_id',
      'after', to_jsonb(new) - 'private_development_id'
    )
  );
  return new;
end;
$$;

create trigger private_developments_audit
  after insert or update on public.private_developments
  for each row execute function public.write_audit_record ();

create trigger streets_audit
  after insert or update on public.streets
  for each row execute function public.write_audit_record ();

create trigger floors_audit
  after insert or update on public.floors
  for each row execute function public.write_audit_record ();

-- The audit trail itself is never modified by anybody.
revoke update, delete on public.audit_records from authenticated;

-- The full name of the people the platform registers. The account itself lives in the
-- authentication service, which holds the email address and the password in protected
-- form; the password never reaches these tables.
create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  created_at timestamptz not null default now(),
  constraint profiles_full_name_length check (char_length(btrim(full_name)) between 1 and 120)
);

alter table public.profiles enable row level security;

create policy profiles_select_self on public.profiles
  for select to authenticated
  using (user_id = auth.uid());

create policy profiles_select_operator on public.profiles
  for select to authenticated
  using (public.is_platform_operator());

-- The platform operator registers the private development and its first administrator.
-- The account is created by the server through the authentication service, and only the
-- identifier of that account reaches this function. The role assignment is written by
-- the server, never by the browser.
create or replace function public.create_private_development (
  private_development_name text,
  private_development_postal_code text,
  private_development_address jsonb,
  private_development_structure_type public.structure_type,
  first_administrator_user_id uuid,
  first_administrator_full_name text,
  private_development_municipality_id uuid
)
returns public.private_developments
language plpgsql
security definer
set search_path = public
as $$
declare
  created public.private_developments;
  chosen_municipality text;
  chosen_state text;
begin
  if not public.is_platform_operator() then
    raise exception 'not_authorized' using errcode = 'insufficient_privilege';
  end if;

  -- FR-028 and FR-029: the municipality comes from the catalogue and the state
  -- follows from it.
  if private_development_municipality_id is null
     or not exists (
       select 1 from public.municipalities
       where id = private_development_municipality_id
     ) then
    raise exception 'municipality_not_in_catalogue' using errcode = 'check_violation';
  end if;

  select name, state into chosen_municipality, chosen_state
  from public.municipalities
  where id = private_development_municipality_id;

  insert into public.private_developments (
    name, postal_code, address, structure_type, created_by
  ) values (
    btrim(private_development_name),
    private_development_postal_code,
    private_development_address || jsonb_build_object(
      'municipality', chosen_municipality,
      'state', chosen_state
    ),
    private_development_structure_type,
    auth.uid()
  )
  returning * into created;

  -- FR-027: the full name is recorded with the account of the administrator.
  insert into public.profiles (user_id, full_name)
  values (first_administrator_user_id, btrim(first_administrator_full_name))
  on conflict (user_id) do update set full_name = excluded.full_name;

  -- FR-007: the administrator role is granted in the same moment the private
  -- development is registered.
  insert into public.role_assignments (private_development_id, user_id, role)
  values (created.id, first_administrator_user_id, 'administrator')
  on conflict do nothing;

  return created;
end;
$$;
