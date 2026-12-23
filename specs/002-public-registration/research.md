# Research: Public Registration of Private Developments

**Phase**: 0 — Outline and Research
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md)

This document holds the decisions that the planning phase takes, each with the reason
and the alternatives that were evaluated. Every one of them is a decision of the plan,
not of the specification: the specification says what the person experiences, and this
document says how the product carries it out.

---

## Decision 1 — The identity lives in Supabase Auth, and the account is created when the code is confirmed

**Decision**: The person is created in the authentication service of Supabase at the
moment the code is confirmed, from the server, with the administrative interface of
the platform. The account is never created from the browser, so a registration that
nobody confirms does not reserve the email. The pending attempt —the name of the home,
the email, the hashed code and the counters of the limits— lives in the table of the
product, and it is deleted when the code is confirmed or when the attempt expires.

**Rationale**: The specification demands two things that a signup from the browser does
not give. The first is the clarification of the author: a registration that nobody
confirms MUST NOT reserve the email, so that the person can register again. A signup
creates the account and reserves the email from that moment, so the person who never
confirms is locked out of their own email. Creating the account from the server, at
the moment of the confirmation, removes the problem: until the code is confirmed there
is no account in the platform. If the write of the confirmation fails after the
account was created, the account is deleted, so that nothing is left behind and the
email is not reserved (FR-010, FR-007). The second is the flow itself: the confirmation is a code
that the person types in a screen of ours, with our copy in Mexican Spanish, and the
registration expires after 24 hours; the rules of that flow live in the tables and in
the code of the product, not in the service.

The identity in the platform also gives the product the two things it needs from here
on: the identifier of the person is the one of the authentication service, so the
policies of the isolation read it with `auth.uid()`, the same function the platform's
own tables use; and the session is renewed, revoked and audited by the platform, which
the constitution asks for.

**Alternatives considered**: The signup from the browser with the service (rejected:
the email stays reserved while the confirmation is pending, which contradicts FR-007).
Accounts and sessions modelled entirely by the product (rejected: it would duplicate
what the platform already does well, and the constitution fixes the platform as the
database and the authentication of the product). Our own cookie with our own sessions
and the platform only as the database (rejected: it keeps two models of session alive,
and the revocation of one of them would not reach the other).

## Decision 2 — The rule of the password is ours, and the hash belongs to the platform

**Decision**: The rule of the password —at least 8 characters, with at least one
letter, one number and one symbol— is validated by the schema of the product, before
anything is written, and the page says which rule a password does not meet. The
account is created in the platform with that password, and the platform stores its
hash. The product never sees the hash and never stores the password.

**Rationale**: The constitution asks for the fewest moving parts and fixes the
authentication in the platform. Hashing the password ourselves would mean keeping a
secret that the platform does not know, and a sign-in that the platform cannot
validate: our hash and the hash of the platform would be two different secrets for the
same person. Validating the rule ourselves keeps the requirement of FR-006 verifiable
— the page tells the person exactly which rule is missing — and the hash stays where
the platform can renew and revoke with it. The password stated in the form is kept
encrypted in the pending attempt, with a key of the environment, until the code is
confirmed or the attempt expires, because the account is created at the confirmation
and the platform needs the password in the clear at that moment.

**Alternatives considered**: Hashing the password with `scrypt` in the product and
sending the hash to the platform (rejected: the platform expects a plain password, and
the account would be created with a hash that the platform would hash again). Keeping
our own table of credentials next to the account of the platform (rejected: two places
that know a secret, and the recovery of the account would depend on ours).

## Decision 3 — The session is the one of the platform, and the row of the product records the tenant

**Decision**: The session is the one of the authentication service of Supabase: a JSON
Web Token in a cookie that only the server reads, renewed by the platform and revoked
with it. The token of access is short-lived —fifteen minutes— and the token of refresh is
rotated on every use, so that a stolen cookie is useful for minutes and not for the whole
life of the session. The session is not closed because the fingerprint of the device
changed, because the people change phones, clear their cookies and the mobile networks
of the country change the address; a change of the fingerprint asks the person to
authenticate again. The cookie is unreadable by the scripts of the page, travels only
over a secure connection and only to its own origin, and the token never travels in the
address of the page, so that the leak of a cookie is the only leak possible. The product keeps a row of its own —the person, the tenant, the identifier of
the session of the platform, the moments of the creation, of the last use and of the
expiry, and the moment of the revocation— because the tenant of the session is a
property of the product and not of the platform, and because the constitution asks for a
session that can be revoked and audited.

**Rationale**: The control of the constitution for the category of identification and
authentication failures asks for a session that the server validates, with an expiry and
a revocation. The session of the platform answers the first two. The row of the product
answers the third with the audit trail of who did what, and it holds the tenant —the
home the session is scoped to—, which the constitution asks for and which the platform
knows nothing about. The cookie carries nothing that the product can read: it is an
opaque token to us, and the claims of the platform are the only place where the identity
lives.

**Alternatives considered**: A token of our own with our own sessions (rejected: it
would keep two models of session alive, and the revocation of one of them would not
reach the other). The row of the product alone, with the cookie carrying our token
(rejected: it duplicates the authentication service, which the constitution already
fixes, and it puts the renewal and the revocation of the session in code that already
exists in the platform). A session that never expires (rejected: it is not a session the
platform can revoke).

## Decision 4 — The email is sent from the server, through the REST interface of Resend

**Decision**: The product sends the transactional email with a plain request to the
REST interface of Resend, with no library of the provider, and the call lives behind an
interface of the product (`lib/email/`) so that the provider can be changed without
touching the feature. The provider is configured by environment variables, and the
sender address is a domain of the company.

**Rationale**: The specification needs one email: the code of the confirmation, in
Mexican Spanish, with the name of the private development. That is a single request
with a single body, and a library would be a dependency for one call. The interface
keeps the feature from knowing the provider, which is the decision the company can
take later without touching the code. The email is sent from the server, so the page
of the visitor loads no script of a third party and FR-020 is not touched.

**Alternatives considered**: The library of the provider (rejected: it is a dependency
for one request). Sending the email from the browser (rejected: it would expose the
credential of the provider to the visitor and would break FR-020). A service of
messages of the platform (rejected: it would add a second backend for one message).

## Decision 5 — The code of the confirmation is short, random and stored hashed

**Decision**: The confirmation code is a random number of six digits, generated with
a cryptographic source of randomness. The database stores only its hash and the moment
it expires (15 minutes). The code expires, asking for a new one invalidates the
previous one, and the number of attempts against one code is limited.

**Rationale**: Six digits is what a person types from an email without effort, and it
is short enough to be entered from a phone. It cannot be stored in the clear, because
a leaked database would otherwise hand over the ability to finish the registration of
anybody. Limiting the attempts against one code is what stops the enumeration of the
space of a million combinations.

**Alternatives considered**: A link instead of a code (rejected: the link leaves the
browser and comes back with a URL that the product would have to treat as a secret, and
the flow of the specification is a code that the person types). A longer code
(rejected: it is more secure but it is worse to type from a phone, and the code is
already protected by the rate limit and by the expiry).

## Decision 6 — The confirmation is one database function, and the rules stay in the server

**Decision**: The rules of the flow —the shape of the code, its expiry, the limits and
the acceptance of the notice— are evaluated by the server, and the write is made by one
function of the database that the server calls: it locks the pending attempt, creates
the private development, creates the role assignment, creates the row of the session and
writes the entry of the audit, in one transaction. If any step fails, nothing is
written.

**Rationale**: FR-004 and FR-010 require that the private development and its first
administrator exist together, and that a refused or interrupted attempt leaves no
half-created record. The data access of the product is the Supabase client, and that
client cannot open a transaction of several statements: every call is its own request.
The function is the only way to keep the lock and the writes in one transaction, and the
lock on the pending attempt is what makes two confirmations of the same code impossible.
The rules of the business do not live in the function: the function receives the values
that the server has already validated.

**Alternatives considered**: Separate writes with a cleanup afterwards (rejected: it
leaves a window in which a private development exists without its administrator, and
FR-004 forbids it). A stored procedure that decides everything (rejected: it would put
the rules of the business inside the database, where they cannot be read with the
rest of the code).

## Decision 7 — The private development is the tenant, and the isolation is in the database

**Decision**: Every row that belongs to a home carries the identifier of its private
development. The policies of Row Level Security read the identifier of the person from
the token of the session, with `auth.uid()`, and the identifier of the tenant from the
row of the session of that person, so that a query that forgets the filter returns
nothing instead of returning another home.

**Rationale**: The constitution requires the isolation by construction, and this is the
only way to have it: the rule lives in the database, and the code of the feature cannot
forget it. The identifier of the person is the `sub` of the token of the platform, and
`auth.uid()` is the function that reads it —the same one that the platform's own tables
use—, so the rules of the platform and the rules of the product speak the same language
and the client of the product gets the isolation without writing a filter. The tenant is
not part of the token, because the person can belong to more than one home; it lives in
the row of the session, and the policies read it through a function of the database that
returns the tenant of the caller and nothing else.

**Alternatives considered**: Filtering in the queries of the application (rejected: it
is a rule that every query has to remember, and one forgotten filter leaks another
home). A separate database per home (rejected: it does not scale with the number of
homes and it makes the reporting of the product impossible). The tenant inside the token
(rejected: the token is issued by the platform, and the product does not control its
claims).

## Decision 8 — The data is reached with the Supabase client, and the writes of the pending attempt use the service role

**Decision**: The product reads and writes with the Supabase client that the
constitution fixes: with the types generated from the schema and with SQL migrations,
without an object-relational mapper. The client of a request that carries a session
presents the token of that session, so that the policies of the isolation apply to it
as they apply to any client. The writes of the pending attempt —the registration and
the counters of the limits— are made with the key of servicio of the platform, from the
server only, because those two tables have no policy for a visitor and because the
person does not have a session yet.

**Rationale**: The constitution fixes the Supabase client as the way of reaching the
data, and the isolation works because the client presents the token: the policies see
`auth.uid()` and decide, and the code of the feature does not write a filter that it
could forget. The key of service never reaches the browser and never appears in a
client of the page; it exists only in the server, and the two tables it touches have no
row that belongs to a person.

**Alternatives considered**: A driver of PostgreSQL with plain SQL (rejected: the
constitution fixes the Supabase client, and the client is what makes the policies of the
isolation apply without filters in the code). The client of the browser (rejected: it
would need the key of service in the browser, which is the same as publishing it).

## Decision 9 — The limit of attempts is counted in the database

**Decision**: The limit of attempts is counted in a table of the database, by the
hash of the origin and by the hash of the email, with the moment of the window. The
counter is increased with a single atomic statement, and the expired windows are
deleted by the daily job.

**Rationale**: The product needs to slow down the abuse, not to stop an attack of
scale. The volume of a registration of a private development is small, and a database
that the product already has is enough to count it. Counting the hash of the email
instead of the email keeps the plaintext out of the table and makes the answer of the
form the same whether the email exists or not, as FR-007 and FR-021 require.

**Alternatives considered**: A cache of the platform (rejected: it adds a service for
a counter). A limit in the infrastructure of the hosting (rejected: it does not know
the email, and it would answer differently depending on whether the email exists). No
limit (rejected: FR-021 requires it).

## Decision 10 — The registration is a public route, and the action of the landing page leads to it

**Decision**: The registration lives under the public group of routes, next to the
landing page: the form on one route and the confirmation on another. The action of
the landing page that registers a private development becomes a link to the form; the
action that signs in keeps leading nowhere, because the sign-in screen is its own
specification.

**Rationale**: FR-023 asks for exactly this. The confirmation needs its own route
because it is a screen the person can leave and come back to, and because the code
that arrives by email can carry the address of the confirmation screen.

**Alternatives considered**: One route with two states (rejected: the person who
leaves the confirmation screen would lose the state of the attempt, and the address
that the email carries would not be a real address). A modal over the landing page
(rejected: the registration is not a detail of the landing page, it is the door of the
product, and it deserves its own address).

## Decision 11 — The expired registrations are purged by a daily job

**Decision**: A scheduled job of the hosting calls a route of the application once a
day, and it deletes the registrations that were not confirmed and that are older than
24 hours. The same cleanup happens opportunistically when a new registration is
created, so that the table never grows between two runs of the job.

**Rationale**: FR-026 says that a registration that nobody confirms expires after 24
hours, and a rule that only the code applies is a rule that the code can forget. The
job makes it true even when nobody registers. The opportunistic cleanup keeps the
table small without waiting for the job.

**Alternatives considered**: Leaving the expired registrations and ignoring them
(rejected: they are personal data of people that never wanted to register, and they
would stay in the database forever). A job of the database (rejected: it would need
a connection outside the application, and the platform already offers the schedule).

## Decision 12 — The copy of the registration is a typed module, and the notice of privacy is written by the company in that module

**Decision**: Every word of the registration is a typed constant in
`features/registration/content.ts`, in Mexican Spanish, as the landing page does. The
brief notice and the complete notice of privacy are part of that module. The complete
notice is a legal text, and the company writes it; the product ships the place where
it lives and the mechanism that shows it in the dialog. Until the company delivers
that text, the module carries a provisional notice, marked as provisional in the code,
in the one place where the words of the page live.

**Rationale**: The constitution asks for the interface in Mexican Spanish and the code
in English, and the landing page already established the pattern of one typed module
with every word of the page. Putting the two notices in that module means that the
text can be reviewed in one place, and that a change of the wording does not touch a
component.

**Alternatives considered**: The text inside the components (rejected: it spreads the
words of the page and makes the review of the copy harder). A file of content loaded
at run time (rejected: it adds a request and it loses the type checking). The notice
written by the product alone (rejected: a notice of privacy is a legal text and it
must be reviewed by the company before it is published).

## Decision 13 — The database is one project of Supabase, with a schema of its own and a role of its own

**Decision**: The database of the product is one project of Supabase, in the region
`us-east-2` (Ohio), because Supabase has no region in Mexico and that is the closest
of the regions of the Americas (`us-east-2`, `us-east-1`, `ca-central-1` and
`sa-east-1` are the ones available). The tables of the product live in a schema of
their own (`app`), and the application connects with a role of its own
(`calzada_app`), created without the privilege `bypassrls` and granted only what it
needs. The migrations are plain SQL files applied over the direct connection of the
project, and the run of the application reaches the database through the shared pooler
in transaction mode, because the application runs on Vercel and opens many
short-lived connections.

**Rationale**: The constitution fixes Supabase as the database and the authentication
of the product, so naming the platform in the plan removes a guesswork that every task
of the implementation would otherwise repeat. The schema of its own keeps the grants of
the application away from `public`, the default of PostgreSQL, where every role can
create objects. The role without `bypassrls` is what makes the isolation a property of
the database and not a promise: the role `postgres` of the platform owns the objects
and can bypass the policies, so the application must not be it. The pooler in
transaction mode is the one the platform recommends for the serverless, and its
limitation —that it does not support prepared statements— does not touch the client of
the product, because the client sends each call on its own.

**Alternatives considered**: A driver of PostgreSQL over the direct connection
(rejected: the constitution fixes the Supabase client, and the pooler is what makes the
connection of Vercel viable). The role `postgres` for the application (rejected: it can
bypass the policies and would make them decorative). The signup from the browser
(rejected: it reserves the email while the confirmation is pending, which contradicts
FR-007). The schema `public` (rejected: every role of the platform can use it, and the
grants of the application would be mixed with the objects of the platform).