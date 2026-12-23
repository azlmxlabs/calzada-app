-- 0004 - The function of the tenant and the function of the confirmation.
--
-- The client of the platform cannot open a transaction of several statements, so
-- the write of the confirmation happens in one function of the database.

-- The tenant of the caller: the home of the session of the person of the token.
-- The function is security definer because the row of the session is protected by
-- its own policy, and it filters by auth.uid() by itself, so it can only ever
-- return the tenant of the caller.
create or replace function app.current_tenant_id()
returns uuid
language sql
stable
security definer
set search_path = app, public
as $$
  select s.private_development_id
  from app.session s
  where s.person_id = auth.uid()
    and s.revoked_at is null
    and s.expires_at > now()
    and exists (
      select 1
      from app.role_assignment r
      where r.person_id = s.person_id
        and r.private_development_id = s.private_development_id
        and r.revoked_at is null
    )
  limit 1
$$;

revoke all on function app.current_tenant_id() from public;
grant execute on function app.current_tenant_id() to authenticated, service_role;

-- The confirmation: it locks the pending attempt and writes the person, the
-- private development, the role, the session and the audit entry in one
-- transaction. If any step fails, nothing is written.
--
-- The function is executable only by the key of service, which lives in the
-- server: the browser never reaches it, and the rules of the flow are evaluated
-- by the server before it calls it.
create or replace function app.confirm_registration(
  p_email_hash text,
  p_code_hash text,
  p_person_id uuid,
  p_person_name text,
  p_email text,
  p_email_normalized text,
  p_private_development_name text,
  p_private_development_kind text,
  p_postal_code char(5),
  p_supabase_session_id text,
  p_ip_hash text,
  p_user_agent text
)
returns uuid
language plpgsql
security definer
set search_path = app, public
as $$
declare
  v_attempt app.registration;
  v_private_development_id uuid;
begin
  -- The lock is what makes two confirmations of the same code impossible.
  select * into v_attempt
  from app.registration
  where email_hash = p_email_hash and code_hash = p_code_hash
  for update;

  if not found then
    raise exception 'attempt_not_found' using errcode = 'P0002';
  end if;

  if v_attempt.expires_at <= now() then
    raise exception 'attempt_expired' using errcode = 'P0002';
  end if;

  if v_attempt.code_expires_at <= now() then
    raise exception 'code_expired' using errcode = 'P0002';
  end if;

  insert into app.person (id, name, email, email_normalized, identity_confirmed_at)
  values (p_person_id, p_person_name, p_email, p_email_normalized, now());

  insert into app.private_development (name, kind, postal_code, created_by)
  values (p_private_development_name, p_private_development_kind, p_postal_code, p_person_id)
  returning id into v_private_development_id;

  insert into app.role_assignment (person_id, private_development_id, role_key, assigned_by)
  values (p_person_id, v_private_development_id, 'administrator', p_person_id);

  insert into app.session (
    person_id,
    private_development_id,
    supabase_session_id,
    expires_at,
    ip_hash,
    user_agent
  )
  values (
    p_person_id,
    v_private_development_id,
    p_supabase_session_id,
    now() + interval '30 days',
    p_ip_hash,
    p_user_agent
  );

  insert into app.audit_log_entry (actor_person_id, action, entity_type, entity_id, after)
  values (
    p_person_id,
    'private_development.registered',
    'private_development',
    v_private_development_id,
    jsonb_build_object(
      'name', p_private_development_name,
      'kind', p_private_development_kind,
      'postal_code', p_postal_code,
      'role_key', 'administrator'
    )
  );

  -- The pending attempt is deleted, so the email is not reserved anymore.
  delete from app.registration where id = v_attempt.id;

  return v_private_development_id;
end
$$;

revoke all on function app.confirm_registration(
  text, text, uuid, text, text, text, text, text, char, text, text, text
) from public, anon, authenticated;
grant execute on function app.confirm_registration(
  text, text, uuid, text, text, text, text, text, char, text, text, text
) to service_role;

-- The counting of the attempts: one atomic statement over the counter, so that
-- two requests at the same time cannot lose a count. When the window that is
-- stored is over, the counter starts again from one.
create or replace function app.count_attempt(p_key text, p_window_start timestamptz)
returns integer
language sql
volatile
security definer
set search_path = app, public
as $$
  insert into app.rate_limit_counter (key, window_start, count)
  values (p_key, p_window_start, 1)
  on conflict (key) do update
    set count = case
          when app.rate_limit_counter.window_start = p_window_start
            then app.rate_limit_counter.count + 1
          else 1
        end,
        window_start = p_window_start
  returning count
$$;

revoke all on function app.count_attempt(text, timestamptz) from public;
grant execute on function app.count_attempt(text, timestamptz) to service_role;
