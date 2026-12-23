# Implementation Plan: Public Registration of Private Developments

**Branch**: `feature/TK-002-public-registration` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-public-registration/spec.md`

## Summary

The public registration of a private development: one public page where a person
states the name of their private development or apartment building, their own name,
their email and a password, confirms a code that arrives at that email, and becomes
the first administrator of the home they just registered.

This is the first feature of the product that writes to the database. It creates the
tenant, the person, the role assignment and the session, in one transaction, and it
creates the pending attempt that waits for the confirmation. The isolation is
enforced by the policies of Row Level Security of the database, not by the filters of
the queries.

The technical approach is the one the constitution fixes —TypeScript, Next.js on
Vercel, Supabase (PostgreSQL 16) with Row Level Security, Tailwind and
shadcn for the interface, Zod for the validation, Vitest and Playwright for the
checks— with three decisions that the specification forced and that are written down
in [research.md](./research.md): the identity and the session belong to the
authentication service of the platform, the account is created at the confirmation and
the hash of the password belongs to the platform, and the transactional email is sent
from the server through the REST interface of Resend.

## The threat model

The feature handles the first personal data that the product receives, so the threats
are written down here, with the control that answers each one.

| Asset | Threat | The control |
| --- | --- | --- |
| The account of the person | The enumeration of the accounts through the registration | The answer is the same one for every refusal, it takes the same time and it never says whether an email exists (FR-007) |
| The account of the person | The abuse of the creation of accounts in a chain | The limits of the attempts by origin and by email, and the limit of the accounts confirmed by one origin (FR-021, FR-029) |
| The password of the person | The reading of the password from the pending attempt | It is encrypted with the key of the environment, it lives only while the attempt lives and it is deleted with it (FR-023) |
| The code of the confirmation | The guessing of the code | Six digits, a hash in the database, an expiry of fifteen minutes and a limit of the attempts against one code (FR-008) |
| The session of the person | The theft of the cookie | The cookie is unreadable by the scripts of the page, travels only over a secure connection and only to its own origin; the token lives fifteen minutes and is rotated on every use (FR-028) |
| The session of the person | The use of a session that lost its role | The function of the tenant asks for a role that still stands, so no home is resolved (FR-030) |
| The private development | The reading of the data of another private development | The isolation is in the database: the policies read the person with `auth.uid()` and the tenant with `app.current_tenant_id()` (FR-012) |
| The audit trail | The recording of a secret | The trail never holds the password, the code, the token of the session or the address of the email (FR-011) |
| The personal data | The keeping of the data of an attempt that nobody confirmed | The attempt expires after twenty-four hours and the daily job deletes it (FR-026) |

The actors are the visitor who registers, the person who is signed in, and the actor
who abuses the form from the outside. The platform of the database and of the identity
holds the identity and the isolation; the provider of the email holds the delivery of
the code and never the content of the product.

## Technical Context

**Language/Version**: TypeScript 5.9.3 on Node.js 22 LTS

**Primary Dependencies**: Next.js 16.5.3 (App Router, React 19.3.1), Tailwind CSS
4.3.5 with shadcn/ui, react-hook-form 7.94.0 with Zod 4.6.7, TanStack Query 5.108.9,
the Supabase client with the types generated from the schema (`@supabase/supabase-js`
and `@supabase/ssr`), Supabase for the PostgreSQL 16 database, the authentication and the
Row Level Security, Resend for the transactional email, Vercel for the hosting and the
scheduled jobs

**Storage**: PostgreSQL 16 on Supabase, with Row Level Security. One Supabase
project, one schema of the application (`app`) and seven tables created by the
migrations of this feature, described in [data-model.md](./data-model.md). The
application reads and writes with the Supabase client, and the policies of the rows
are the ones that decide what it can see

**Testing**: Vitest 4 with Testing Library for the units, Playwright for the
end-to-end journey of the registration against a real Supabase project and a fake
provider of the email, axe for the accessibility scan, Lighthouse for the performance budget

**Target Platform**: A web application in the browser, on a phone and on a computer,
served by Vercel

**Project Type**: A web application with a public route and a server that owns the
sessions

**Performance Goals**: The budgets of the constitution: the largest contentful paint
of 2500 milliseconds or less, the interaction to next paint of 200 milliseconds or
less, the cumulative layout shift of 0.1 or less, the total blocking time of 200
milliseconds or less, a Lighthouse performance of 90 or more, an accessibility of 100
and a best practices of 90 or more, measured on a production build under simulated
mobile throttling

**Constraints**: The interface is in Mexican Spanish and the code, the identifiers
and the comments are in English. The page loads no script of a third party and sets
no cookie before the person signs in. Every word of the page comes from the content
module and every colour, spacing and radius comes from the tokens of DESIGN.md. The
tests are written before the code and they fail before it. The page works with the
keyboard alone, at 200 percent zoom, at 320 pixels wide and in both themes

**Scale/Scope**: One public page, one confirmation screen, one dialog, three actions
of the server and one scheduled route. The tables are created empty and the feature
creates one row of each kind per registration. The product begins with a handful of
homes and grows by the hundreds, so the design does not assume a volume that does not
exist yet

### The platform of the data: Supabase

The database of the product is one project of Supabase —PostgreSQL 16 with Row Level
Security— and this plan names the provider instead of saying "the managed platform",
because the constitution already fixes Supabase as the platform of the database. This
section states how the feature uses it, so that the tasks of the implementation do
not have to decide it.

**The project**: one project, one region. Supabase has no region in Mexico, so the
project goes in `us-east-2` (Ohio), the closest of the regions of the Americas
(`us-east-2`, `us-east-1`, `ca-central-1` and `sa-east-1` are the ones available).
The region is the only thing of the platform that the company chooses before the
project is created.

**The identity**: the authentication service of the platform holds the identity of the
person. The account is created from the server, at the moment the code is confirmed,
with the administrative interface of the platform and with the identity already
confirmed, because the code proved that the person controls the email. It is never
created from the browser, so a registration that nobody confirms does not reserve the
email. The pending attempt lives in a table of the product, and it is deleted when
the code is confirmed or when the attempt expires.

**The session**: the session is the one of the platform, a JSON Web Token in a cookie
that only the server reads, renewed and revoked with it. The product keeps a row of
its own with the person, the tenant, the identifier of the session of the platform and
the moments of the creation, of the last use, of the expiry and of the revocation,
because the tenant of the session is a property of the product and because the
constitution asks for a session that can be revoked and audited.

**The schema**: the tables of the product live in a schema of their own (`app`), not
in `public`, so that the grants of the application are scoped and the default of
PostgreSQL —where every role can use `public`— does not apply to them. Every table
turns on the isolation and forces it (`enable row level security` and
`force row level security`), so that the owner of the table cannot read it either.

**The roles**: Supabase creates the roles `anon`, `authenticated` and
`service_role`, and the role `postgres`, which owns the objects and can bypass the
policies. The application reaches the data with the client of the platform, which
presents the token of the session, so that the policies see `auth.uid()` and decide.
The role that bypasses the policies is `service_role`, and its key lives only in the
server: the browser never reaches it, and `anon` has no privilege at all over the
schema of the application. The migrations also create the role of the product
(`calzada_app`), without the privilege `bypassrls`, without membership in any other
role and with `noinherit`, for the scripts that connect directly. The credentials of
`postgres` never reach the application and never reach the browser.

**The key of service**: the two tables of the pending attempt —the registration and
the counters of the limits— have no policy for a visitor, because a visitor has no
person and no tenant. Their writes are made with the key of service of the platform,
from the server only. That key never reaches the browser and never appears in a client
of the page.

**The isolation**: the policies read the identifier of the person with `auth.uid()`,
which is the `sub` of the token, and the identifier of the tenant from the row of the
session of that person, through a function of the database that returns the tenant of
the caller and nothing else. The tenant is not part of the token, because a person can
administer more than one home.

**The functions that write**: the contract of the database says that the writes of the
registration and of the confirmation happen in one transaction, and the Supabase
client cannot open a transaction of several statements. The write of the confirmation
is therefore made by one function of the database that the server calls: it locks the
pending attempt, creates the private development, creates the role assignment, creates
the row of the session and writes the entry of the audit. The rules of the flow are
evaluated by the server, and the function receives the values that the server has
already validated. The function is `security definer`, and it is executable only by
`service_role`: the browser cannot reach it, and the key that can reach it lives only
in the server. The function of the tenant is also `security definer`, and it filters by
`auth.uid()` by itself, so that it can only ever return the tenant of the caller.

**The migrations**: the migrations are plain SQL files in `supabase/migrations/`,
applied in order with the command line of the platform (`supabase link` and
`supabase db push`), with the credentials of the owner of the objects. The types of
the schema are generated with `supabase gen types typescript` and live in
`lib/db/database.types.ts`. Each migration has its inverse in `supabase/rollback/`, because
the backup of the platform is not a rollback.

**The variables of the environment**: `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` (the client of the page and of the server, with the
token of the session), `SUPABASE_SERVICE_ROLE_KEY` (only in the server),
`PASSWORD_CIPHER_KEY` (the key that protects the password while the attempt lives),
`RESEND_API_KEY`, `EMAIL_FROM` (the address that sends the code) and `CRON_SECRET` (the
secret of the scheduled route). None of the secrets is exposed to the browser.

**The daily job**: the purge of the expired registrations runs in the schedule of
Vercel (`vercel.json`), which calls the route of the application. The cron of the
database was rejected: it would need a connection outside the application, and the
platform already offers the schedule.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle and gate | How the feature meets it | Result |
| --- | --- | --- |
| I — Simplicity First | One backend, one database, the authentication of the platform, no object-relational mapper, one external service and only to send one email | Pass, with the deviation of the Complexity Tracking |
| II — No Ghost Tasks | Every task of this feature comes from a requirement of the specification or from a decision of this plan | Pass |
| III — Security First | The review against the OWASP Top 10 is written in the record of the review; the controls are in the isolation of the database, in the password of the platform, in the session that can be revoked, in the limit of the attempts and in the headers of the platform | Pass |
| IV — Code Quality Rules | TypeScript in strict mode, the linter and the formatter in the pipeline, the shared schema of the validation so that the form and the server cannot drift apart | Pass |
| V — Tests Before Code | The unit scenarios of the validation, of the hash, of the code and of the limits, and the end-to-end scenario of the whole journey, are written before the code and fail before it | Pass |
| VI — Accessibility for Everyone | The page meets WCAG 2.1 AA: the keyboard alone, the visible focus, the dialog with its trap of the focus, the zoom of 200 percent and the width of 320 pixels, and the scan with axe with no serious and no critical violation | Pass |
| Architecture and code standards | The stack is the one the constitution fixes: TypeScript, Next.js App Router, React 19, Turbopack, Vercel, Supabase (PostgreSQL 16, authentication and Row Level Security) with the Supabase client, Tailwind v4 with shadcn/ui, TanStack Query, react-hook-form with Zod, date-fns with the Mexican locale, Vitest 4, Playwright, ESLint 9, Prettier 3, GitHub Actions and Sentry | Pass | |
| API and data contracts | The interfaces are written in `contracts/interface-contract.md` before the code, and the schema of the validation is the same one for the form and for the server | Pass |
| OWASP control mapping | The categories of the Top 10 that apply are identified in the record of the review, with the control of each one | Pass |
| Accessibility standard | The design system of DESIGN.md is the only source of the style, and the new components that the feature needs are added to it in the same task that introduces them | Pass |
| Design system and token rules | Every colour, spacing, radius and duration comes from the tokens of DESIGN.md; no component writes a value of its own | Pass |
| Performance budgets | The audit of the project measures the page on a production build under simulated mobile throttling, and the pipeline fails when a measurement leaves its budget | Pass |
| Localization and formats | The interface is in Mexican Spanish, the code in English, the dates and the amounts follow the constitution; this feature carries no amount of money | Pass |
| Observability and audit | The registration writes its entry in the audit log with the actor, the moment, the entity and the values that were set, and it never records the password, the code or the token | Pass |
| Domain vocabulary | The interface says *Privada*, *Edificio departamental* and *Administrador*, exactly as the constitution writes them | Pass |
| Version control and branch strategy | The change enters through a pull request against a protected `main`, with a squash merge and a conventional message | Pass |

**Re-checked after Phase 1**: no principle changed its result. The two deviations of
the Complexity Tracking were identified before the research, and they are written down
with the reason and with the alternative that was rejected.

## Project Structure

### Documentation (this feature)

```text
specs/002-public-registration/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
│   └── interface-contract.md
├── spec.md              # The specification and its clarification (/speckit-specify, /speckit-clarify)
├── analysis.md          # The report of /speckit-analyze
├── checklists/          # The quality checklists of the feature
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
├── app/
│   ├── layout.tsx                 # Root layout: fonts, theme script, metadata
│   ├── (public)/
│   │   ├── page.tsx                # The landing page, already built
│   │   └── registro/
│   │       ├── page.tsx            # The form of the registration
│   │       └── confirmar/
│   │           └── page.tsx        # The screen of the confirmation of the email
│   └── api/
│       └── cron/
│           └── purge-registrations/
│               └── route.ts        # The daily job that deletes the expired attempts
├── components/
│   └── ui/                         # The shadcn primitives owned by the repository
│       ├── button.tsx              # already built
│       ├── card.tsx                # already built
│       ├── separator.tsx           # already built
│       ├── input.tsx               # new
│       ├── label.tsx               # new
│       ├── checkbox.tsx            # new
│       └── dialog.tsx              # new, the dialog of the complete privacy notice
├── features/
│   ├── landing/                    # The landing page, already built
│   └── registration/
│       ├── content.ts              # Every word of the registration, in Mexican Spanish
│       ├── form/
│       │   ├── registration-form.tsx   # The form, with react-hook-form and Zod
│       │   └── field.tsx               # The field of the form, with its label and its error
│       ├── sections/
│       │   ├── registration-intro.tsx  # What the person is about to do
│       │   └── privacy-notice.tsx      # The brief notice, the checkbox and the dialog
│       └── actions/
│           ├── submit-registration.ts  # The action of the form
│           ├── confirm-registration.ts # The action of the code
│           └── resend-code.ts          # The action that sends the code again
├── lib/
│   ├── config.ts                   # The configuration of the application, validated at startup
│   ├── utils.ts                    # The helpers of the classes
│   ├── db/
│   │   ├── client.ts               # The Supabase client of the request, with the token of the session
│   │   ├── service.ts              # The client with the key of service, only in the server
│   │   ├── database.types.ts       # The types generated from the schema
│   │   ├── tenant.ts               # The tenant of the session and the context of the isolation
│   │   └── audit.ts                # The writing of the audit log
│   ├── auth/
│   │   ├── code.ts                 # The generation and the verification of the code
│   │   ├── account.ts              # The creation of the account in Supabase Auth, at the confirmation
│   │   ├── session.ts              # The creation, the renewal and the revocation of the session
│   │   └── rate-limit.ts           # The counting of the attempts
│   ├── email/
│   │   ├── provider.ts             # The interface of the provider and the fake of the tests
│   │   └── templates.ts            # The subject and the body of the confirmation, in Mexican Spanish
│   ├── validation/
│   │   └── registration.ts         # The schema of Zod, shared by the form and by the server
│   └── observability/              # The structured logging
├── styles/
│   ├── globals.css                 # Tailwind v4 theme with the tokens of DESIGN.md
│   └── print.css                   # The printed version of the page
├── supabase/
│   ├── config.jsonc                # The configuration of the project and the link to it
│   ├── migrations/                 # The SQL files: the schema, the role, the tables, the policies and the functions
│   └── rollback/                   # The inverse of every migration, because the backup is not a rollback
├── scripts/
│   └── lighthouse.mjs              # already built
├── tests/
│   ├── unit/
│   │   ├── landing/                # already built
│   │   └── registration/           # The validation, the hash, the code, the limits
│   └── e2e/
│       ├── landing-*.spec.ts       # already built
│       ├── accessibility.spec.ts    # already built
│       └── registration.spec.ts    # The whole journey of the registration
└── docs/
    └── reviews/                    # The review record of every pull request
```

**Structure Decision**: one Next.js application at the root of the repository, with the
project files outside of `app/`, as the landing page established: `app/` holds the
routing only, and `components/`, `features/` and `lib/` are its siblings. The
registration is its own feature module, `features/registration/`, because it belongs
to no core: it is public and it is not scoped to a home. Its three parts are
separated the way the landing separated them: the words live in `content.ts`, the
pieces of the page live in `sections/` and `form/`, and the writes live in `actions/`.
The code that belongs to the platform and not to the feature —the hash, the session,
the code, the limits, the connection and the email— lives in `lib/`, because the next
features of the product will use all of it. The migrations live in `supabase/`, with
the plain SQL files that the Supabase project receives.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| One external service that the constitution does not fix: the transactional email provider, Resend | The specification requires a code that arrives at the email of the person, and the stack of the constitution has no way to send one. The call is a single request to a REST interface, made from the server, behind an interface of the product, so that the provider can be changed without touching the feature | Sending the email from the browser was rejected: it would expose the credential of the provider to the visitor and it would break FR-020. A library of the provider was rejected: it is a dependency for one request. A service of messages of the platform was rejected: it would add a second backend for one message |
