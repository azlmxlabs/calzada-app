-- 0001 - The schema of the application and the roles that reach it.
--
-- The tables of the product live in a schema of their own, so that the grants of
-- the application are scoped and the default of PostgreSQL -where every role can
-- use the public schema- does not apply to them.

create schema if not exists app;

-- The role of the product owns the grants of the tables of the schema. It has no
-- privilege to bypass the policies of the rows, it inherits nothing from other
-- roles, and it cannot log in: the application reaches the data with the roles of
-- the platform (authenticated and service_role), never with a credential of its own.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'calzada_app') then
    create role calzada_app nologin noinherit nobypassrls;
  end if;
end
$$;

revoke all on schema app from public;
grant usage on schema app to authenticated, service_role, calzada_app;

-- The visitor of the public pages is the role anon: it must not reach a single
-- table of the application.
revoke all on schema app from anon;
