-- 0003 - The isolation of the rows and the policies of every table.
--
-- The isolation is a property of the database and not a promise of the code: a
-- query that forgets the filter returns nothing instead of returning the data of
-- another private development.
--
-- The policies read the person with auth.uid(), which is the subject of the token
-- of the session, and the tenant with app.current_tenant_id(), which is the home
-- of that session.

alter table app.private_development enable row level security;
alter table app.private_development force row level security;
alter table app.person enable row level security;
alter table app.person force row level security;
alter table app.role_assignment enable row level security;
alter table app.role_assignment force row level security;
alter table app.session enable row level security;
alter table app.session force row level security;
alter table app.audit_log_entry enable row level security;
alter table app.audit_log_entry force row level security;
alter table app.registration enable row level security;
alter table app.registration force row level security;
alter table app.rate_limit_counter enable row level security;
alter table app.rate_limit_counter force row level security;

-- The person sees only the private development of the session of its home.
create policy private_development_is_visible_to_its_tenant
  on app.private_development
  for select
  to authenticated
  using (id = app.current_tenant_id());

-- The person sees only itself.
create policy person_is_visible_to_itself
  on app.person
  for select
  to authenticated
  using (id = auth.uid());

-- The roles are visible to the people of the same home.
create policy role_assignment_is_visible_to_its_tenant
  on app.role_assignment
  for select
  to authenticated
  using (private_development_id = app.current_tenant_id());

-- The sessions are visible only to the person that owns them.
create policy session_is_visible_to_its_owner
  on app.session
  for select
  to authenticated
  using (person_id = auth.uid());

-- The audit trail is visible only to its actor.
create policy audit_log_entry_is_visible_to_its_actor
  on app.audit_log_entry
  for select
  to authenticated
  using (actor_person_id = auth.uid());

-- The pending attempt and the counters of the limits have no policy for a
-- visitor: they belong to the server, which writes them with the key of service.
--
-- The privileges of the tables: the person that is signed in reads its own home,
-- and the server writes with the key of service. The visitor without a session
-- has no privilege at all.
grant select on app.private_development to authenticated;
grant select on app.person to authenticated;
grant select on app.role_assignment to authenticated;
grant select on app.session to authenticated;
grant select on app.audit_log_entry to authenticated;

-- The key of service writes the pending attempt and the counters of the limits,
-- reads the person to know whether the address already belongs to an account,
-- renews the row of its own session and writes the entry of an attempt that happens
-- before the person exists. The home, the role and the audit trail of the privileged
-- actions are written only by the function of the confirmation, so that no request
-- can create a home of its own.
grant select, insert, update, delete on app.registration to service_role;
grant select, insert, update, delete on app.rate_limit_counter to service_role;
grant select on app.person to service_role;
grant select, update on app.session to service_role;
grant insert on app.audit_log_entry to service_role;
grant usage, select on all sequences in schema app to service_role;
