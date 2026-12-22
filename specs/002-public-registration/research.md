# Research: Public Registration of Private Developments

**Phase**: 0 — Outline and Research
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md)

This document holds the decisions that the planning phase takes, each with the reason
and the alternatives that were evaluated. Every one of them is a decision of the plan,
not of the specification: the specification says what the person experiences, and this
document says how the product carries it out.

---

## Decision 1 — The accounts and the sessions of the product are ours, not the ones of the platform

**Decision**: The person, the session and the confirmation are modelled in the tables
of the product, in the same schema and with the same isolation rules. The
authentication service of the managed platform is not used.

**Rationale**: Two decisions of the specification conflict with how a hosted
authentication service behaves. The first is the one the author settled in the
clarification: a registration that nobody confirms MUST NOT reserve the email, so
that the person can register again. A hosted service creates the account at the moment
of the signup and reserves the email from that moment, so the person who never
confirms is locked out of their own email. The second is the flow itself: the
confirmation is a code that the person types in a screen of ours, with our copy in
Mexican Spanish, and the registration expires after 24 hours.

Owning the accounts also means the session is one the constitution can ask for: a row
that can be revoked, an expiry, and an audit trail of who did what.

**Alternatives considered**: The hosted authentication service with a custom template
and a custom SMTP (rejected: the email stays reserved while the confirmation is
pending, which contradicts FR-007, and the flow of the code and of the expiry belongs
to the service instead of to the product).

## Decision 2 — The password is hashed with scrypt, from the standard library of Node

**Decision**: The password is hashed with `scrypt` from `node:crypto`, with a random
salt per person, a cost parameter and a constant-time comparison. The result is
stored as one string that carries the algorithm, its parameters and the salt, so that
the cost can be raised later without a migration that rewrites the hashes.

**Rationale**: The constitution fixes the stack and asks for the fewest moving parts.
`scrypt` is a memory-hard key derivation function, it is on the list of the accepted
choices of OWASP, and it comes with Node, so the product adds no dependency for it.
The salt per person and the constant-time comparison are what make the verification
safe against a rainbow table and against a timing attack.

**Alternatives considered**: `bcrypt` through a native dependency (rejected: it adds
a package and, in the case of the native one, a build step for something Node
already does). `argon2id` (rejected: it needs a native module and it is a dependency
that the constitution does not fix). Hashing without a salt (rejected: two people with
the same password would have the same hash).

## Decision 3 — The session is a row, and the cookie carries an opaque token

**Decision**: A session is a row with the identifier of the person, the tenant, the
moment it was created, the moment it expires and the moment it was revoked. The
cookie carries a random token of 32 bytes; the database stores only its hash. The
session lasts 30 days and renews itself while the person uses the product. Signing
out deletes the row, and the cookie is expired in the browser.

**Rationale**: The control of the constitution for the category of identification and
authentication failures asks for a session that the server validates, with an expiry
and a revocation. A row gives all three. The cookie carries nothing that identifies
the person, so that a stolen cookie can be traced to one session and revoked without
touching the other sessions of the same person. The hash in the database means that
a read of the table does not hand over the sessions.

**Alternatives considered**: A token that carries the identity signed by the platform
(rejected: it cannot be revoked one by one without a denylist, which is the list the
session table was meant to avoid). A session that never expires (rejected: it is not
a session the platform can revoke).

## Decision 4 — The email is sent from the server, through the REST interface of a transactional provider

**Decision**: The product sends the transactional email with a plain request to the
REST interface of the provider, with no library of the provider, and the call lives
behind an interface of the product (`lib/email/`) so that the provider can be changed
without touching the feature. The provider is configured by environment variables, and
the sender address is a domain of the company.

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

## Decision 6 — The registration and the creation of the private development happen in one transaction

**Decision**: The confirmation runs in a single database transaction that locks the
pending registration, creates the person, creates the private development, creates
the role assignment, creates the session, deletes the pending registration and writes
the audit entry. If any step fails, nothing is written.

**Rationale**: FR-004 and FR-010 require that the private development and its first
administrator exist together, and that a refused or interrupted attempt leaves no
half-created record. The only way to guarantee it is one transaction. The lock on the
pending registration is what makes two confirmations of the same code impossible.

**Alternatives considered**: Separate writes with a cleanup afterwards (rejected: it
leaves a window in which a private development exists without its administrator, and
FR-004 forbids it). A stored procedure that does everything (rejected: it would put
the rules of the business inside the database, where they cannot be read with the
rest of the code).

## Decision 7 — The private development is the tenant, and the isolation is in the database

**Decision**: Every row that belongs to a home carries the identifier of its private
development. The policies of Row Level Security read the identifier of the person and
of the tenant from the connection itself, so that a query that forgets the filter
returns nothing instead of returning another home.

**Rationale**: The constitution requires the isolation by construction, and this is
the only way to have it: the rule lives in the database, and the code of the feature
cannot forget it. The tenant of a session is set once, when the connection opens the
transaction, and every statement of that transaction sees it.

**Alternatives considered**: Filtering in the queries of the application (rejected: it
is a rule that every query has to remember, and one forgotten filter leaks another
home). A separate database per home (rejected: it does not scale with the number of
homes and it makes the reporting of the product impossible).

## Decision 8 — The queries are raw SQL over a pooled connection, with a role that cannot bypass the policies

**Decision**: The server talks to PostgreSQL with the plain driver, over the pooled
connection of the platform. The application connects with a role that has no privilege
to bypass the policies of the rows, and the migrations are plain SQL files applied
with the command line of the platform.

**Rationale**: The constitution asks for raw SQL and for no object-relational mapper,
and the client library of the platform is built around the authentication of the
platform, which this feature does not use. Raw SQL makes the policies of the
isolation visible in the code and in the migrations, which is where a reviewer can
read them. The role without the privilege to bypass the policies is what makes the
isolation a property of the database and not a promise.

**Alternatives considered**: The client library of the platform (rejected: it is built
for the authentication of the platform and for a stateless token, and this feature
owns the session). An object-relational mapper (rejected: the constitution forbids
it). A driver that connects as the owner of the database (rejected: that role can
bypass the policies and would make them decorative).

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
it lives and the mechanism that shows it in the dialog.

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