# Implementation Plan: Private Development Registration and Structure

**Branch**: `feature/TK-003-private-development-onboarding` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-private-development-onboarding/spec.md`

## Summary

Establish the first working slice of Calzada App: a platform operator registers a
private development (or apartment building) with its basic details and the account of
its first administrator, and the first administrator completes its structure with
streets or floors.

The technical approach is a single Next.js 16 application on Vercel, with Supabase
providing PostgreSQL, authentication and file storage. Tenant isolation is enforced by
PostgreSQL Row Level Security so that a query cannot read another private
development's data even if the application code is wrong, which is what principle VIII
of the constitution demands. The interface is built with Tailwind CSS v4 and shadcn/ui
components owned by the repository, with every visible string in Mexican Spanish from a
single typed dictionary.

## Technical Context

**Language/Version**: TypeScript 5.9 (strict) on Node.js 22 LTS (Next.js 16 requires Node 20.9 or newer)

**Primary Dependencies**: next 16 (App Router, Turbopack default), react 19, @supabase/supabase-js, @supabase/ssr, @tanstack/react-query 5, @tanstack/react-table 8, tailwindcss 4, shadcn/ui (React 19 and Tailwind v4 compatible), react-hook-form, zod, date-fns

**Storage**: PostgreSQL through Supabase (private development, structure elements, role assignments, catalogue of municipalities, audit trail); Supabase Storage for the residents' by-laws and logos in later features

**Testing**: Vitest 4 with Testing Library for unit and component tests; Playwright for end-to-end flows and the automated accessibility scan through axe

**Target Platform**: Responsive web application, browsers Chrome 111+, Edge 111+, Firefox 111+, Safari 16.4+ (Next.js 16 support baseline), with a deliberate mobile-first experience

**Project Type**: Multi-tenant web application (one repository, one Next.js app, one Supabase project)

**Performance Goals**: Lighthouse Performance 90 or more, Accessibility 100, Best Practices 90 or more, LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less on mobile throttling; interactive reads within 800 ms at the 95th percentile

**Constraints**: Mexican Spanish interface with English code; WCAG 2.1 AA; isolation between private developments enforced in the database; money as exact decimals; free-tier hosting (Vercel Hobby and Supabase free tier) during the first stages; a single maintainer, so the operational surface must stay small

**Scale/Scope**: One private development per tenant, a first feature of 4 user stories, 31 functional requirements and roughly 12 screens; expected to grow to 200 streets or floors per private development in the first release

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate for this feature | Status |
|---|---|---|
| I. Simplicity First | One application, one backend service, no ORM, no internationalization library, no extra abstraction layer | Pass |
| II. No Ghost Tasks | Work is authorized by task TK-003 and by the approved specification | Pass |
| III. Security First | Authentication on the server, Row Level Security policies on every table, validation at the boundary, no secrets in code or logs | Pass |
| IV. Code Quality Rules | TypeScript strict mode, ESLint and Prettier enforced in the pipeline, business rules isolated in the domain layer | Pass |
| V. Tests Before Code | Unit, end-to-end and regression scenarios are defined in the task phase before any implementation is written | Pass |
| VI. Accessibility for Everyone | WCAG 2.1 AA, keyboard operation for every flow, automated axe scan in continuous integration | Pass |
| VII. Design Tokens Are the Source of Truth | DESIGN.md is delivered together with this plan, and shadcn components live in the repository so tokens can be changed | Pass |
| VIII. Information Security and Tenant Isolation | Isolation is enforced by Row Level Security policies that scope every table by private development, and is covered by automated cross-tenant tests | Pass |
| IX. Performance Standards | Server-rendered first paint, the performance budgets are measured with Lighthouse in continuous integration | Pass |
| X. Language and Market | Interface in Mexican Spanish from a typed dictionary; code, identifiers and comments in English | Pass |
| XI. Necessary Comments | The rules that decide isolation, registration validity and audit are documented at their definition | Pass |
| XII. Version Control and Branch Strategy | Branch follows the naming convention with the task identifier, changes travel through a pull request and a squash merge, commits follow Conventional Commits | Pass |

*Re-checked after Phase 1 design: all gates still pass. The design does not weaken any
principle; the isolation rule is stronger because it is enforced by the database.*

## Project Structure

### Documentation (this feature)

```text
specs/001-private-development-onboarding/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── spec.md              # Approved specification
├── checklists/          # Specification quality checklist
├── contracts/           # Phase 1 output
│   ├── database-schema.sql   # Schema and Row Level Security policies
│   └── openapi.yaml          # HTTP contract of the route handlers
└── tasks.md             # Phase 2 output (not created here)
```

### Source Code (repository root)

```text
src/
├── app/                          # App Router routes and layouts
│   ├── (auth)/                  # Sign in and session handling
│   ├── (platform)/              # Platform operator area (private development registry)
│   ├── (private-development)/   # Area scoped to one private development
│   │   ├── administration/      # Administrator screens
│   │   ├── committee/           # Committee screens (later features)
│   │   └── resident/            # Resident screens (later features)
│   └── api/                     # Route handlers that expose the HTTP contract
├── components/
│   ├── ui/                      # shadcn components owned by the project
│   └── shared/                  # Product components built on the primitives
├── features/                    # Domain modules, one per core (separation required)
│   ├── administration/          # domain, ui, server
│   ├── committee/               # domain, ui, server
│   └── resident/                # domain, ui, server
├── server/                      # Server-only code, never imported by the browser
│   ├── supabase/                # Browser and server clients, session handling
│   ├── queries/                 # Read queries scoped to a private development
│   └── actions/                 # Server actions for commands
├── lib/                         # Cross-cutting utilities: money, dates, identifiers
├── i18n/                        # es-MX dictionary and typed keys
├── styles/                      # Tailwind entry point and the token definitions
└── types/                       # Shared type declarations

supabase/
├── migrations/                  # SQL migrations, applied in order
└── seed.sql                     # Development data with synthetic values only

tests/
├── unit/                        # Domain and component tests
├── e2e/                         # Playwright flows, including the accessibility scan
└── fixtures/                    # Synthetic people, private developments and receipts

docs/
├── contracts.md                 # How the contracts folder is maintained
└── runbook.md                   # Operational steps for releases and incidents

.github/workflows/               # Continuous integration: lint, types, tests, build

DESIGN.md                        # Design tokens and components (source of truth)
AGENTS.md                        # Guidance for AI contributors

```

**Structure Decision**: A single Next.js application with a folder per core inside
src/features. The constitution requires that the rules of administration, the committee
and the resident are not interleaved, so each core owns its domain, its interface and
its server code, and the three cores share only src/components, src/lib and
src/server. The database holds the isolation guarantee, and the three cores are also
separated there by the role assignment that links a person to a private development.
A monorepo with separate packages is rejected because a single application is simpler
to deploy, and a separate backend service is rejected because it would duplicate the
isolation logic that Row Level Security already provides.

## Complexity Tracking

No violations of the constitution were found, so no complexity exception is recorded.
The decisions that could have added complexity (an ORM, a second identity provider, a
monorepo, an internationalization library) were evaluated and rejected in research.md.
