# Phase 0 Research: Private Development Registration and Structure

**Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md) | **Constitution**: v1.2.0

This document resolves every open question of the technical context. Each decision states
what was chosen, why, and what was evaluated and rejected, as required by principle I
(Simplicity First) of the constitution.

## Decision 1 - Hosting: Vercel over AWS Amplify

- **Decision**: Vercel (Hobby plan) hosts the Next.js application.
- **Rationale**: Amplify Hosting and Vercel are both capable, but Amplify's free tier
  couples the project to AWS Cognito for authentication, which would mean running two
  identity systems (Cognito plus Supabase Auth) and translating between them on every
  request. Amplify also brings IAM configuration and build-step indirection that a
  single-maintainer project does not need. Vercel hosts the Next.js application with
  zero configuration, keeps Supabase as the single backend, and both free tiers cover
  the expected load of a private development platform in Mexico.
- **Alternatives considered**: AWS Amplify (rejected: duplicate identity system, more
  operational surface for a solo maintainer); Cloudflare Pages (rejected: weaker
  Next.js App Router support); self-hosted Node server (rejected: it moves the work
  from product features to infrastructure maintenance, which the constitution
  explicitly discourages for a one-person team).

## Decision 2 - Framework: Next.js 16 with the App Router

- **Decision**: Next.js 16 (App Router, React 19, Turbopack as the default bundler),
  TypeScript 5.9 in strict mode, deployed on Vercel.
- **Rationale**: Next.js 16 is the current stable release. The App Router provides
  server rendering and server actions, which matter for the performance budget of the
  constitution: a resident checking their status on a cellular connection gets a fast
  first paint. Vercel deploys it with no pipeline to maintain. Turbopack is the
  default in 16, which keeps local builds and continuous integration fast.
- **Alternatives considered**: Remix or React Router 7 (rejected: equivalent
  capability but no deployment advantage); a separate SPA plus API (rejected: two
  applications to deploy and secure for no product benefit); SvelteKit or Nuxt
  (rejected: shadcn/ui, which is part of the chosen stack, is React-first).

## Decision 3 - Backend: Supabase as a single service

- **Decision**: Supabase provides PostgreSQL, authentication, object storage, and
  optional edge functions and cron jobs.
- **Rationale**: The constitution requires that data isolation be enforced by
  construction, so that no query can forget to scope itself to a private development.
  PostgreSQL Row Level Security enforces that inside the database, below the
  application layer, which is stronger than any application-level filter a future
  contributor could forget. Supabase also provides authentication and file storage in
  the same project, which keeps the number of moving parts low.
- **Alternatives considered**: Managed Postgres plus a separate authentication provider
  (rejected: two vendors and an isolation guarantee that depends on application code
  rather than the database); Firebase (rejected: weaker relational and transactional
  guarantees for money, quotas and reports, and no SQL-level isolation); Prisma with
  Postgres (rejected for now: an extra layer with its own semantics around Row Level
  Security, and the queries this product needs are well served by direct SQL).

## Decision 4 - Data access: typed Supabase client without an ORM

- **Decision**: The application talks to Postgres through the Supabase client, with
  database types generated from the schema by the Supabase CLI. Schema changes are
  written as SQL migrations applied with the same CLI.
- **Rationale**: Row Level Security works most predictably when the query and the
  policy are visible together. An ORM adds an abstraction that obscures both, and its
  benefits are not needed at this stage of the product. Generated types give the same
  compile-time safety an ORM would, without a runtime layer.
- **Alternatives considered**: Drizzle (rejected for now: an acceptable alternative if
  complex queries become hard to write, but it adds a layer before it is needed);
  Prisma (rejected: heavier runtime and a weaker fit with Row Level Security);
  hand-written row types (rejected: they drift from the database).

## Decision 5 - User interface: shadcn/ui over Tailwind CSS v4

- **Decision**: Tailwind CSS v4 with its CSS-first configuration, and shadcn/ui
  components whose source code lives in the repository.
- **Rationale**: shadcn/ui copies component source into the project instead of
  installing a packaged library. That is exactly what principle VII of the constitution
  requires: the design tokens are the source of truth, and the components are the
  project's own code, editable when the design system needs to change. Tailwind v4 is
  supported by the current shadcn CLI and React 19.
- **Alternatives considered**: Mantine, Chakra or Material UI (rejected: packaged
  libraries whose internal styling cannot be fully aligned with the tokens defined in
  DESIGN.md); hand-written components (rejected: rebuilding accessible primitives is a
  large and avoidable effort, and accessibility is a hard requirement).

## Decision 6 - Server state: TanStack Query v5

- **Decision**: TanStack Query v5 for client-side reads and mutations, with the first
  payload hydrated from React Server Components.
- **Rationale**: The constitution requires performance on cellular connections and
  correct, verifiable state. The hybrid pattern gives a fast server-rendered first
  paint and a resilient client cache with retries and invalidation for the
  interactions that follow. It also gives a single, uniform way to handle the errors
  that the specification requires to be explained in plain language.
- **Alternatives considered**: SWR (rejected: less control over invalidation and
  mutation semantics, which the administration screens need); plain fetch with
  useState (rejected: re-implements caching, retries and invalidation badly); Redux
  Toolkit (rejected: global client state is not needed yet, and server state does not
  belong in it).

## Decision 7 - Forms and validation: react-hook-form with Zod

- **Decision**: react-hook-form for form state and Zod schemas for validation, shared
  between the browser and the server.
- **Rationale**: The same schema validates in the form and again at the server
  boundary, which is one of the OWASP controls the constitution requires. One schema
  also means the error messages a person reads are defined once, in Mexican Spanish.
- **Alternatives considered**: Server actions with hand-written validation (rejected:
  duplicated validation logic); Formik (rejected: less actively maintained).

## Decision 8 - Language of the interface: Mexican Spanish without a routing library

- **Decision**: All interface text lives in a single typed dictionary for es-MX,
  loaded from the repository. The product has one language, so no locale routing or
  translation framework is introduced.
- **Rationale**: The constitution requires the interface in Spanish (Mexico) and the
  code in English. A single dictionary with typed keys gives compile-time safety for
  missing or misspelled keys, which is the only benefit an internationalization
  library would add here, without its routing complexity.
- **Alternatives considered**: next-intl (rejected: it is the right choice if a second
  language is ever required, and it would add complexity today for a product that
  serves one market); hardcoded strings in components (rejected: impossible to audit
  and it violates the requirement that every message be reviewable).

## Decision 9 - Money, dates and identity: exact decimals, Mexican formats, UUIDs

- **Decision**: Amounts are stored as numeric(12,2) in Postgres and handled with
  decimal arithmetic, never floating point. Dates are stored in UTC with the private
  development's time zone applied for display, and formatted with the es-MX locale.
  Identifiers are UUIDs.
- **Rationale**: The product's core value is trust in financial figures. Floating point
  arithmetic is prohibited by the constitution. Numeric columns keep sums exact. Time
  zone handling matters because quotas are monthly and the private development decides
  its own schedule. UUIDs avoid enumerable identifiers, which the constitution
  requires for tenant isolation.
- **Alternatives considered**: integer minor units (equivalent and also acceptable;
  numeric was chosen because it reads naturally in reporting queries); local time
  storage (rejected: breaks when the private development's time zone changes);
  sequential identifiers (rejected: they allow enumeration across private
  developments).

## Decision 10 - Testing: Vitest, Testing Library and Playwright

- **Decision**: Vitest 4 with Testing Library for unit and component tests, and
  Playwright for end-to-end tests, including automated accessibility checks through
  axe.
- **Rationale**: The constitution requires unit, end-to-end and regression scenarios to
  be defined before implementation, with an accessibility gate in continuous
  integration. Vitest runs fast enough to be used while writing code, Playwright
  covers the real flows and can run the same accessibility scan the constitution
  demands.
- **Alternatives considered**: Jest (rejected: slower and no longer the default for new
  React projects); Cypress (rejected: Playwright covers the same ground with better
  parallel execution and built-in accessibility scanning).

## Decision 11 - Continuous integration and quality gates

- **Decision**: GitHub Actions runs linting, formatting check, type checking, unit
  tests, end-to-end tests, an accessibility scan, a dependency audit and a production
  build. The results are required status checks for the protected branches.
- **Rationale**: The constitution makes the definition of done enforceable, and the
  branch protection on main already requires passing checks. The pipeline is what
  makes those checks real.
- **Alternatives considered**: A single combined job (rejected: failures are harder to
  diagnose); an external continuous integration service (rejected: the checks must
  live in the repository to be auditable).

## Decision 12 - Observability and error reporting

- **Decision**: Structured server-side logging with request identifiers, and Sentry for
  error reporting in the free tier.
- **Rationale**: The constitution requires that failures be observable with enough
  context to diagnose a production problem without reproducing it locally, and
  requires that logs never contain secrets or personal data.
- **Alternatives considered**: Log-only approach (rejected: it does not give error
  grouping or release tracking); a paid observability platform (rejected: not needed
  at this scale).

## Decision 13 - The first administrator account is created by the server

- **Decision**: The route handler that registers a private development creates the
  account of the first administrator through the administration interface of Supabase
  Auth, using the service role key held only on the server, and then calls the
  `create_private_development` database function with the identifier of that account.
- **Rationale**: The password must reach the authentication service and only the
  authentication service. Creating the account in the browser would require sending
  the service role key to the client, which would break the isolation the constitution
  requires. Creating the account inside a database function would require writing a
  password hash by hand, which duplicates the logic of the authentication service and
  would put a secret in the SQL contract.
- **Alternatives considered**: Creating the account in the browser (rejected: it
  exposes the service role key); inserting into `auth.users` from a database function
  (rejected: it means hashing the password by hand and storing it in the contract);
  a pending account plus an invitation email (rejected: it was the previous decision
  for this feature and the specification now asks for the account to be ready as soon as
  the registration is saved).

## Decision 14 - The catalogue of municipalities is part of the product data

- **Decision**: The municipalities of Mexico are held in a catalogue table with the
  state each municipality belongs to. The registration form reads that catalogue, and
  the state is written by the database, never by the client.
- **Rationale**: The municipality and the state of a private development are the
  grouping every later report and filter uses. When they are free text, the same
  place ends up written in several ways and the reports by state come out wrong.
  The catalogue is small, it changes rarely, and it is read by everybody and written
  only by the operating company.
- **Alternatives considered**: Free text for both (rejected: the same place can be
  recorded in several ways); a catalogue of states with a free-text municipality
  (rejected: it leaves the field that matters most unconstrained); an external
  postal-code service (rejected: it adds a paid dependency and a rate limit for a
  lookup that changes once in a while).

## Open questions carried forward

- The monthly report generation will use Supabase cron and edge functions; it belongs
  to a later feature and is not decided here.
- Transactional email delivery is not decided here. This feature sends no email; the
  invitations to residents and to committee members belong to a later feature.
- The surcharge calculation rules remain configurable per private development and are
  tracked as an open question in the constitution.
- The catalogue of municipalities needs a way to be updated, since Mexico's
  municipalities change over time. The shape of that update belongs to the planning
  phase.