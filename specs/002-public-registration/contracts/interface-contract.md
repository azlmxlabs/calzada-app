# Interface Contract: Public Registration of Private Developments

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md), [research.md](./research.md), [data-model.md](../data-model.md)

This document states the interfaces of the feature: the routes the visitor reaches,
the actions the server exposes, the scheduled route, the contract of the database and
the contract of the email. Every interface here is the boundary the feature has with
the rest of the product.

---

## 1. The public routes

### `GET /registro`

The form of the registration. It is a public route, it needs no account, and it is
the address the action of the landing page leads to (FR-023).

It renders:

- The introduction: what the person is about to do, and that they will be the first
  administrator of their private development (FR-002).
- The form with the six fields: the name of the private development, its kind, its
  postal code, the name of the person, their email and their password.
- The brief privacy notice, with the acceptance checkbox and the link to the complete
  notice (FR-014).
- The button to submit.

The route sets no cookie and loads no script of a third party (FR-020).

### `GET /registro/confirmar`

The screen of the confirmation. It is reached after the form is sent, and the email
of the code carries this address so that a person who opens the email lands on it.

It renders:

- The message that the email must be confirmed before signing in (FR-025).
- The field of the six digits.
- The button to send the code again.
- The button to return to the home.

The screen never states whether the email exists.

### The action of the landing page

The action that registers a private development becomes a link to `/registro`. The
action that signs in keeps leading nowhere, because the sign-in screen is its own
specification (FR-023).

---

## 2. The actions of the server

The actions are the only way the browser reaches the database. They are called from
the form and they never accept anything that the validation of the domain does not
accept first.

### `submitRegistration(input)`

| | |
| --- | --- |
| **Input** | `privateDevelopmentName`, `kind`, `postalCode`, `personName`, `email`, `password`, `privacyAccepted` |
| **Output** | `{ ok: true }` and the person is sent to `/registro/confirmar`, or `{ ok: false, error }` with the error of the field or a message of the page |
| **Errors** | `invalid_field` with the name of the field and the reason, `email_in_use`, `too_many_attempts`, `email_not_sent` |

What it does, in this order:

1. It counts the attempts of the origin and of the email. If one of them is over its
   limit, it answers `too_many_attempts` without saying which one (FR-021).
2. It validates the input with the schema of the domain. A field that is wrong
   answers `invalid_field` with the name of the field and the reason, in Mexican
   Spanish (FR-015).
3. It refuses the attempt when the email belongs to a person that already exists, and
   it answers `email_in_use` without saying anything about that person (FR-007).
4. It refuses the attempt when the privacy notice was not accepted (FR-014).
5. It creates the pending attempt, with the code hashed, the password encrypted and
   the expiry of 24 hours (FR-026).
6. It sends the email with the code. When the provider fails, it deletes the attempt
   and answers `email_not_sent` (case of edge of the specification).
7. It sets a signed cookie with the normalized address of the attempt, so that the
   confirmation screen can send the code again without asking for it and the address
   does not travel in the address of the page (FR-025).
8. It answers `{ ok: true }`.

### `confirmRegistration(input)`

| | |
| --- | --- |
| **Input** | `code`. The address of the attempt comes from the signed cookie, so that it has a single source of truth and it never travels in the address of the page |
| **Output** | `{ ok: true }` and the session is created, or `{ ok: false, error }` |
| **Errors** | `invalid_code`, `code_expired`, `too_many_attempts`, `email_not_sent`, `attempt_not_found` |

What it does, in one transaction:

1. It counts the attempts of the origin and of the email (FR-021).
2. It reads the address of the attempt from the signed cookie. When the cookie is
   missing or expired, it answers `attempt_not_found` and it writes nothing.
3. It finds the pending attempt by the hash of the email and by the code, and it
   locks it. When the attempt is not there, when it is older than 24 hours or when
   the code expired, it answers with the corresponding error and it writes nothing
   (FR-008, FR-009, FR-026).
4. It creates the account in the authentication service of the platform, from the
   server, with the identity already confirmed, because the code proved that the
   person controls the email.
5. It creates the person, the private development, the role assignment and the row of
   the session, and it writes the entry of the audit, in one transaction of the
   database (FR-004, FR-005, FR-011).
6. When the transaction fails, it deletes the account it created in the platform, so
   that nothing is left behind and the email is not reserved, and it answers with the
   error of the page.
7. It deletes the pending attempt, so the email is not reserved anymore (FR-007).
8. It sets the cookie of the session and answers `{ ok: true }` (FR-013).

### `resendCode(input)`

| | |
| --- | --- |
| **Input** | none. The address of the attempt comes from the signed cookie |
| **Output** | `{ ok: true }`, always |
| **Errors** | `too_many_attempts`, `attempt_not_found` |

It sends a new code and invalidates the previous one (FR-008). It answers the same
way whether the email exists or not, so that it cannot be used to find out who is
registered (FR-007).

When the signed cookie of the attempt is missing or expired, the answer is
`attempt_not_found`, which says nothing about the address, and the screen offers the
way to return to the form.

---

## 3. The scheduled route

### `POST /api/cron/purge-registrations`

It is called once a day by the schedule of the hosting. It deletes the pending
attempts whose expiry is older than the moment (FR-026), and the windows of the
counters of attempts that are over.

It requires the header of the schedule of the hosting, and it answers with the number
of rows it deleted.

---

## 4. The contract of the database

### The project and the schema

The database is one project of Supabase, and the tables of the product live in a
schema of their own (`app`). The migrations are plain SQL files in
`supabase/migrations/`, applied with the command line of the platform, and they create
the schema, the role of the product, the tables, the policies and the function of the
confirmation.

### The role of the application

The role `calzada_app` is created by the migrations without the privilege `bypassrls`,
without membership in any other role and with `noinherit`, and it is granted only what
it needs. The credentials of `postgres` and the key of service never reach the
browser.

### The owner of the function and the key of every write

The function of the confirmation is owned by the role of the platform (`postgres`),
because that role owns the tables and is the only one that can write the person, the
home, the role, the session and the audit trail in one transaction. The function is
`security definer` and it is executable only by the key of service: the browser never
reaches it, and the rules of the flow are evaluated by the server before it calls it.
The isolation is not left in the hands of that owner: the key of service has grants
only over the two tables of the pending attempt, over the read of the person and over
the renewal of its own session, so the only path that writes a home is the function.

| What | Who writes it | With which key |
| --- | --- | --- |
| `registration` | The server | The key of service |
| `rate_limit_counter` | The server | The key of service |
| `audit_log_entry` of an attempt that happens before the person exists | The server | The key of service |
| `person`, `private_development`, `role_assignment`, `session` and the `audit_log_entry` of the registration | The function `app.confirm_registration` | The key of service, calling the function |

### The context of the isolation

The client of a request that carries a session presents the token of that session, so
that the policies see the person with `auth.uid()` —the `sub` of the token— and read
the tenant from the row of the session of that person, through the function
`app.current_tenant_id()`, which returns the tenant of the caller and nothing else. A
request without a session presents the key of service: it writes the two tables of
the pending attempt, it reads the person to know whether an address already belongs
to an account, and it renews the row of its own session. It cannot write a home, a
role or an audit trail of a privileged action.

### The policies

| Table | The policy |
| --- | --- |
| `private_development` | A row is visible when its `id` is the tenant of the session |
| `person` | A row is visible when its `id` is `auth.uid()` |
| `role_assignment` | A row is visible when its home is the tenant of the session |
| `session` | A row is visible when its person is `auth.uid()` |
| `registration` | No row is visible to the client of the page; only the key of service reaches it |
| `rate_limit_counter` | No row is visible to the client of the page |
| `audit_log_entry` | A row is visible when its `actor_person_id` is `auth.uid()`, and it is written only by the function of the confirmation |

The write of the confirmation is done by one function of the database with its own
privileges, so that the application cannot write a home or a role that does not belong
to the session.

### The transaction of the confirmation

The client of the platform cannot open a transaction of several statements, so the write
of the confirmation is made by one function of the database:

```sql
begin;
  select * from registration where email_hash = $1 and code_hash = $2 for update;
  -- the person, the home, the role, the session and the audit entry
  delete from registration where id = $3;
commit;
```

The lock is what makes two confirmations of the same code impossible.

---

## 5. The contract of the email

The feature sends one message: the code of the confirmation.

| | |
| --- | --- |
| **Sender** | The address of the company, configured by environment variable |
| **Recipient** | The address the person stated |
| **Subject** | In Mexican Spanish, in the content module |
| **Body** | In Mexican Spanish, in the content module: the name of the private development, the code, and that the code expires |
| **Transport** | `https` to the REST interface of the transactional provider, from the server |
| **Failure** | The attempt is deleted and the action answers `email_not_sent` |

The interface of the provider lives in `lib/email/`:

```ts
interface EmailProvider {
  send(message: { to: string; subject: string; html: string; text: string }): Promise<void>;
}
```

The tests use an implementation that captures the message instead of sending it, so
that the journey of the registration can be verified without a provider and without a
secret.

---

## 6. The limits

| Limit | Value | Counted by | Answers |
| --- | --- | --- | --- |
| Attempts of the form by an origin | 5 in 10 minutes | The hash of the origin | `too_many_attempts` |
| Attempts of the form by an email | 3 in 10 minutes | The hash of the email | `too_many_attempts` |
| Attempts of the code by an email | 5 in 15 minutes | The hash of the email | `invalid_code` |
| Codes sent to the same email | 3 in 10 minutes | The hash of the email | `too_many_attempts` |

Every answer of the limit is the same for every origin and every email, and none of
them says whether the email exists (FR-007, FR-021).

---

## 7. The isolation of what the visitor reads

The pages of the registration read no record of the product. The only things they
read are the content module and the state of the session, and the only thing they
write is the pending attempt. A visitor that is not signed in cannot read a home, a
person, a role, a session or a counter, and the policies of the database say so
before the code is written (FR-012).