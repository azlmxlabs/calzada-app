-- The inverse of 0004.

drop function if exists app.count_attempt(text, timestamptz);
drop function if exists app.confirm_registration(
  text, text, uuid, text, text, text, text, text, char, text, text, text
);
drop function if exists app.current_tenant_id();
