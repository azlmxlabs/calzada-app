# Data Model: Public Registration of Private Developments

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md), [research.md](./research.md)

## Summary

This feature writes to the database for the first time. It creates the tenant of the
product —the private development— together with the person who registered it, the
role that makes that person its first administrator, and the session that signs them
in. It also creates the pending attempt itself, the record that waits for the
confirmation of the email, and it counts the attempts that the limits of abuse need.

Every one of these tables belongs to a schema of the application (`app`) inside the
project of Supabase, and to the isolation rules of the constitution: the policies of
Row Level Security read the person with `auth.uid()` and the tenant from the row of
the session, and a query that forgets the filter returns nothing.

## The tables

### `private_development` — the tenant

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key, generated |
| `name` | `text` | Not empty, at most 120 characters, the name the person stated |
| `kind` | `text` | `private_development` or `apartment_building`; the kind decides whether the home has streets or floors, and it is decided at the registration because it is part of what the person states |
| `postal_code` | `char(5)` | Five digits of the Mexican postal code |
| `state` | `text` | `active`. No other state exists yet; the states of a home come with the administration core |
| `created_by` | `uuid` | The person who registered it, the one who becomes its first administrator |
| `created_at` | `timestamptz` | The moment of the creation, which is the moment of the confirmation |

The row and its administrator are created in the same transaction. There is no state in
which the home exists without the person who registered it (FR-004).

### `person` — the account

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key. It is the identifier of the account in Supabase Auth, so that the policies of the isolation can compare it with `auth.uid()` |
| `name` | `text` | Not empty, at most 120 characters, the name of the person |
| `email` | `text` | The address the person stated, as they wrote it. The account of the platform keeps it too |
| `email_normalized` | `text` | Unique. The address trimmed and in lower case; the uniqueness of the account is decided on this column |
| `identity_confirmed_at` | `timestamptz` | The moment the code was confirmed. The person is created only at the confirmation, so the identity is confirmed by construction and this column says when |
| `created_at` | `timestamptz` | The moment of the creation |

The person exists only when the identity was confirmed. A pending attempt is not a
person; it is a row of `registration`, and there is no account in the platform either.
The password belongs to the account of the platform: the product validates the rule
of the password and never stores the hash.

### `role_assignment` — the link between a person and a role

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key, generated |
| `person_id` | `uuid` | The person |
| `private_development_id` | `uuid` | The home |
| `role_key` | `text` | The key of the role. This feature creates only `administrator`; the catalog of the roles of the committee comes with the administration core |
| `assigned_at` | `timestamptz` | The moment of the assignment |
| `assigned_by` | `uuid` | The one who assigned it. In this feature it is the person themself, at the moment of the registration |
| `revoked_at` | `timestamptz` | Null while the role stands. The revocation never deletes the row, because the audit needs the history |

One person can hold the same role once on the same home. A person can hold several
roles and can administer more than one home, as the constitution allows.

### `session` — the signed-in person

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key, generated |
| `person_id` | `uuid` | The person who is signed in. It is the identifier of the account in the platform |
| `private_development_id` | `uuid` | The home the session is scoped to. The switcher of the home, which the constitution names, will change it |
| `supabase_session_id` | `text` | The identifier of the session of the platform. The token of the cookie belongs to the platform and never touches this table |
| `created_at` | `timestamptz` | The moment of the creation |
| `last_seen_at` | `timestamptz` | The last moment the session was used, for the renewal |
| `expires_at` | `timestamptz` | Thirty days after the creation, renewed while the person uses the product. It is the horizon of the session; the token of access that the platform issues lives fifteen minutes and is rotated on every use |
| `revoked_at` | `timestamptz` | Null while the session stands. Signing out revokes the session of the platform and revokes this row |
| `ip_hash` | `text` | The hash of the origin of the session. The address is personal data and it does not stay in the clear |
| `user_agent` | `text` | The agent of the browser, for the audit of the session |

The agent and the hash of the origin are also the fingerprint of the device: the
product compares them with the last use of the session, and a change asks the person
to authenticate again. It never closes the session by itself, because the people change
phones, clear their cookies and the mobile networks change the address.

### `registration` — the pending attempt

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key, generated |
| `private_development_name` | `text` | What the person stated |
| `private_development_kind` | `text` | What the person stated |
| `postal_code` | `char(5)` | What the person stated |
| `person_name` | `text` | What the person stated |
| `email` | `text` | The address the code was sent to. It lives here for the 24 hours of the attempt and it is deleted with the attempt |
| `email_hash` | `text` | The hash of the address. It is the key of the limit of attempts, and it is what the confirmation looks up, so that the address never has to be compared in the clear |
| `code_hash` | `text` | The hash of the six digits that were sent. The code itself is never stored |
| `password_ciphertext` | `text` | The password stated in the form, encrypted with a key of the environment. It lives only while the attempt lives, and it is deleted with the attempt |
| `code_expires_at` | `timestamptz` | Fifteen minutes after the attempt |
| `attempts` | `int` | The number of times the code was tried. It is limited |
| `origin_hash` | `text` | The hash of the origin of the attempt, the key of the other limit. The origin is the address of the client, normalized and hashed with the secret of the environment, so the address never stays in the clear |
| `created_at` | `timestamptz` | The moment of the attempt |
| `expires_at` | `timestamptz` | Twenty-four hours after the attempt |

The row is deleted when the code is confirmed and when the attempt expires, so the
table never holds an attempt that is over. While the row exists, the email it states is
not reserved: a second attempt with the same address is allowed (FR-007). The
password it holds is encrypted, and it exists only because the account is created at
the confirmation, when the platform needs the password in the clear.

### `rate_limit_counter` — the counting of the attempts

| Column | Type | Rules |
| --- | --- | --- |
| `key` | `text` | Primary key. `origin:<hash>` or `email:<hash>` |
| `window_start` | `timestamptz` | The beginning of the window |
| `count` | `int` | The number of attempts in the window |

The counter is increased with one atomic statement, and the windows that are over are
deleted by the daily job. The window of the counter of the origin is a week, because the
limit of the accounts confirmed by one origin is a weekly one, and the window of the
counters of the form is an hour.

### `audit_log_entry` — the record of the privileged actions

| Column | Type | Rules |
| --- | --- | --- |
| `id` | `uuid` | Primary key, generated |
| `actor_person_id` | `uuid` | The person who did it. Null for the actions that happen before the person exists |
| `action` | `text` | The name of the action, for example `private_development.registered` or `session.created` |
| `entity_type` | `text` | The kind of the record that was touched |
| `entity_id` | `uuid` | The record that was touched |
| `occurred_at` | `timestamptz` | The moment of the action |
| `before` | `jsonb` | The values before the action, when the action changes a record |
| `after` | `jsonb` | The values that were set |

The entry of the registration records the name of the home, its kind and its postal
code. It never records the password, the code, the token of the session or the
address of the email, as the constitution requires of the audit.

## The expirations

The three moments of the feature that end something are written here, so that no
artifact carries them in its own words. The source of truth of each duration is the
constant of the code that holds it.

| What expires | How long | The source of truth |
| --- | --- | --- |
| The code of the confirmation | Fifteen minutes | `CODE_EXPIRATION_MINUTES`, in `lib/auth/code.ts` |
| The pending attempt | Twenty-four hours | The attempt itself, and the cookie that remembers it, in `lib/auth/session.ts` |
| The session | Thirty days, renewed while the person uses the product | `app.session.expires_at`, written by the function of the confirmation |
| The token of access of the session | Fifteen minutes, rotated on every use | The configuration of the platform, in `supabase/config.jsonc` and in the dashboard of the project |

## The rules of validation

| Field | Rule | Comes from |
| --- | --- | --- |
| Name of the home | Not empty, at most 120 characters | FR-006 |
| Kind of the home | `private_development` or `apartment_building` | FR-003 |
| Postal code | Five digits | FR-006 |
| Name of the person | Not empty, at most 120 characters | FR-006 |
| Email | The shape of an address; trimmed and in lower case it must not belong to a person that already exists | FR-006, FR-007 |
| Password | At least 8 characters, with at least one letter, one number and one symbol | FR-006 |
| Confirmation code | Six digits; the attempt of one code is limited; the code expires after 15 minutes | FR-008 |

The rules live in one schema of validation, and the form and the server use the same
one, so that what the person sees and what the server accepts cannot drift apart.

## The cycles of life

**The pending attempt**: it is created when the form is sent, and it leaves the table
in one of two ways. It is confirmed, and the row is deleted inside the transaction
that creates the person, the home, the role and the session. Or it expires after 24
hours, and the row is deleted by the daily job or by the next attempt that cleans it
up. There is no third way.

**The session**: it is created at the confirmation, it is renewed while the person
uses the product, and it ends when it is revoked by the sign-out, when it expires, or
when the person is deactivated.

**The private development**: it is created active, and it stays that way in this
feature. Everything that happens to it afterwards belongs to the administration core.

## What this feature does not create

No unit, no resident, no member of the committee, no concept of charge or of expense,
no quota, no payment, no receipt, no project, no survey and no amenity. The only
records that exist after a registration are the ones listed above (FR-024).

## The content of the page

The words of the registration are a typed module in the repository
(`features/registration/content.ts`), in Mexican Spanish, as the landing page does
with its own content.

### `RegistrationContent`

| Field | Type | Rules |
| --- | --- | --- |
| `meta` | `PageMeta` | The title and the description of the page |
| `intro` | `IntroContent` | What the person is about to do, and that they will be the first administrator |
| `fields` | `FieldContent[]` | The label, the help and the placeholder of every field |
| `rules` | `RulesContent` | The rule of the password and the format of the postal code, in words |
| `privacy` | `PrivacyContent` | The brief notice, the complete notice and the label of the acceptance |
| `confirmation` | `ConfirmationContent` | The screen of the confirmation: the message, the label of the field of the code, the label of the button to send the code again and the label of the button to return to the home |
| `messages` | `MessageContent` | Every message of the page: the errors of the fields, the error of the code, the error of the limit of attempts and the message of success |