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
Vercel, PostgreSQL on the managed platform with Row Level Security, Tailwind and
shadcn for the interface, Zod for the validation, Vitest and Playwright for the
checks— with three decisions that the specification forced and that are written down
in [research.md](./research.md): the accounts and the sessions are ours and not the
ones of the platform, the password is hashed with `scrypt` from the standard library
of Node, and the transactional email is sent from the server through the REST
interface of a provider.

## Technical Context

**Language/Version**: TypeScript 5.9.3 on Node.js 22 LTS

**Primary Dependencies**: Next.js 16.5.3 (App Router, React 19.3.1), Tailwind CSS
4.3.5 with shadcn/ui, react-hook-form 7.94.0 with Zod 4.6.7, TanStack Query 5.108.9,
`pg` (the driver of PostgreSQL), the PostgreSQL of the managed platform with Row
Level Security, Vercel for the hosting and the scheduled jobs

**Storage**: PostgreSQL 16 on the managed platform, with Row Level Security. Seven
tables are created by the migrations of this feature, described in
[data-model.md](./data-model.md)

**Testing**: Vitest 4 with Testing Library for the units, Playwright for the
end-to-end journey of the registration against a real PostgreSQL and a fake provider
of the email, axe for the accessibility scan, Lighthouse for the performance budget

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

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle and gate | How the feature meets it | Result |
| --- | --- | --- |
| I — Simplicity First | One backend, one database, no object-relational mapper, no service of sessions of its own, one external service and only to send one email | Pass, with the deviation of the Complexity Tracking |
| II — No Ghost Tasks | Every task of this feature comes from a requirement of the specification or from a decision of this plan | Pass |
| III — Security First | The review against the OWASP Top 10 is written in the record of the review; the controls are in the isolation of the database, in the hash of the password, in the session of the server, in the limit of the attempts and in the headers of the platform | Pass |
| IV — Code Quality Rules | TypeScript in strict mode, the linter and the formatter in the pipeline, the shared schema of the validation so that the form and the server cannot drift apart | Pass |
| V — Tests Before Code | The unit scenarios of the validation, of the hash, of the code and of the limits, and the end-to-end scenario of the whole journey, are written before the code and fail before it | Pass |
| VI — Accessibility for Everyone | The page meets WCAG 2.1 AA: the keyboard alone, the visible focus, the dialog with its trap of the focus, the zoom of 200 percent and the width of 320 pixels, and the scan with axe with no serious and no critical violation | Pass |
| Architecture and code standards | The stack is the one the constitution fixes: TypeScript, Next.js App Router, React 19, Turbopack, Vercel, the managed PostgreSQL with Row Level Security, Tailwind v4 with shadcn/ui, TanStack Query, react-hook-form with Zod, date-fns with the Mexican locale, Vitest 4, Playwright, ESLint 9, Prettier 3, GitHub Actions and Sentry | Pass, with the driver `pg` of the Complexity Tracking |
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
│           └── purgar-registros/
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
│   │   ├── pool.ts                 # The pooled connection, with the role of the application
│   │   ├── query.ts                # The helpers of the transaction and of the context of isolation
│   │   └── audit.ts                # The writing of the audit log
│   ├── auth/
│   │   ├── password.ts             # The hash and the verification of the password, with scrypt
│   │   ├── code.ts                 # The generation and the verification of the code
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
│   └── migrations/                 # The SQL files: the tables, the policies and the role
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
the plain SQL files that the platform applies.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| One external service that the constitution does not fix: the transactional email provider | The specification requires a code that arrives at the email of the person, and the stack of the constitution has no way to send one. The call is a single request to a REST interface, made from the server, behind an interface of the product, so that the provider can be changed without touching the feature | Sending the email from the browser was rejected: it would expose the credential of the provider to the visitor and it would break FR-020. A library of the provider was rejected: it is a dependency for one request. A service of messages of the platform was rejected: it would add a second backend for one message |
| One dependency that the constitution does not name: the driver `pg` of PostgreSQL | The accounts and the sessions belong to the product, and the client library of the platform is built around the authentication of the platform and around a stateless token. The feature talks to the database with plain SQL, over the pooled connection of the platform, with a role that cannot bypass the policies of the isolation | The client library of the platform was rejected: it does not fit the session that this feature owns. An object-relational mapper was rejected: the constitution forbids it, and the queries of this feature are few and visible in the clear |