-- The inverse of 0003.

revoke select on app.private_development from authenticated;
revoke select on app.person from authenticated;
revoke select on app.role_assignment from authenticated;
revoke select on app.session from authenticated;
revoke select on app.audit_log_entry from authenticated;

drop policy if exists audit_log_entry_is_visible_to_its_actor on app.audit_log_entry;
drop policy if exists session_is_visible_to_its_owner on app.session;
drop policy if exists role_assignment_is_visible_to_its_tenant on app.role_assignment;
drop policy if exists person_is_visible_to_itself on app.person;
drop policy if exists private_development_is_visible_to_its_tenant on app.private_development;

alter table app.rate_limit_counter no force row level security;
alter table app.registration no force row level security;
alter table app.audit_log_entry no force row level security;
alter table app.session no force row level security;
alter table app.role_assignment no force row level security;
alter table app.person no force row level security;
alter table app.private_development no force row level security;
