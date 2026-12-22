# Implementation Plan: Public Landing Page

**Branch**: `feature/TK-001-public-landing-page` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-public-landing-page/spec.md`

## Summary

The public landing page of Calzada App: the first screen anyone sees, the one that
explains what the product is and who it serves, and the one that carries the two
actions of the product — the registration of a private development and the sign-in.
The page is public, it is written entirely in Mexican Spanish, it is published in the
light and the dark theme, it holds a short silent abstract clip in its header, and it
is complete and usable with the motion turned off.

Until the registration and the sign-in screens exist (they are separate
specifications), the two actions are carried by the page as real buttons that can be
pressed but lead nowhere and ask for nothing. The page is a static route with no
database, no account, no analytics and no third-party script.

The implementation is the Next.js application of the project, scaffolded in this
feature, with the landing page as its first route.

## Technical Context

**Language/Version**: TypeScript 5.9 in strict mode, on Node.js 22 LTS

**Primary Dependencies**: Next.js 16 (App Router, React 19, Turbopack), Tailwind CSS v4,
shadcn/ui components owned by the repository, TanStack Query v5, react-hook-form with
Zod, Vitest 4 with Testing Library, Playwright with an automated accessibility scan,
ESLint 9, Prettier 3, Remotion (build-time only, for the header clip)

**Storage**: none for this feature. The page reads no database and writes no record.
The theme choice is kept in the browser (localStorage). The backend of the project is
Supabase (PostgreSQL, authentication, storage), and it is not touched by this feature.

**Testing**: Vitest 4 with Testing Library for the component behaviour, Playwright for
the end-to-end journey and the automated accessibility scan, Lighthouse for the
performance budgets

**Target Platform**: web, deployed on Vercel; the page is fully static and is readable
on a phone on a cellular connection

**Project Type**: web application (single Next.js application, no monorepo)

**Performance Goals**: the budgets of the constitution, measured with Lighthouse on a
production build under simulated mobile throttling: LCP ≤ 2.5 s, INP ≤ 200 ms,
CLS ≤ 0.1, TBT ≤ 200 ms, Performance ≥ 90, Accessibility = 100, Best Practices ≥ 90

**Constraints**: Mexican Spanish in every visible string, English in every identifier
and comment; WCAG 2.1 AA; the tokens of DESIGN.md are the only source of visual style;
no inline styles and no literal colour, spacing, radius or font size in the code; no
analytics or tracking of the visitor; no account, no personal data, and no contact
channel on the page; the movement respects the preference of the operating system and
is never the only way to understand the page

**Scale/Scope**: one public route, four content sections, one header clip, two
actions, two themes; the rest of the product is out of scope and belongs to the
specifications that follow

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Result |
| --- | --- | --- |
| I. Simplicity First | No ORM, no i18n library, no CMS, no theme library, no motion library, one backend | PASS — see research.md, decisions 1, 2, 3, 6 |
| II. No Ghost Tasks | The work is described by the approved specification and by the tasks written from this plan | PASS — the tasks are produced by `/speckit-tasks` from this plan |
| III. Security First | The page accepts no input, stores no personal data, calls no third party; OWASP categories reviewed in the task record | PASS — see research.md, decision 9 |
| IV. Code Quality Rules | One responsibility per module; content, presentation and behaviour separated; lint and format in CI | PASS |
| V. Tests Before Code | The unit, end-to-end and regression scenarios come from the specification and are written before the implementation | PASS |
| VI. Accessibility for Everyone | Keyboard operable, visible focus, semantic HTML, axe scan with no serious or critical violations, reduced motion honoured | PASS — see research.md, decisions 3, 10 |
| VII. Design Tokens Are the Source of Truth | Every colour, spacing, radius and font size comes from DESIGN.md through the theme file; the screens are reviewed in Stitch against the synchronized design system | PASS — the screens are produced between the analysis and the implementation, as the design gate requires |
| VIII. Information Security and Tenant Isolation | The page reads no tenant data at all; no query path is opened | PASS — not applicable to this feature, by construction |
| IX. Performance Standards | Static route, system font loading, poster image with declared dimensions, no third-party script; Lighthouse run in CI and attached to the pull request | PASS — see research.md, decisions 8, 11 |
| X. Language and Market | Every visible string in Mexican Spanish, every identifier and comment in English, no mixed language in a view | PASS |
| XI. Necessary Comments | The non-obvious decisions (theme script, playback trigger, placeholder actions) carry the reason | PASS |
| XII. Version Control and Branch Strategy | One branch per task, pull request, squash merge, linear history, protected main | PASS — the plan itself travels on `chore/TK-001-landing-page-plan` |

Complexity tracking: no violation. The plan adds no abstraction that the
specification does not require. The single build-time dependency that is not in the
standard stack is Remotion, and its justification is in research.md, decision 4.

## Project Structure

### Documentation (this feature)

```text
specs/001-public-landing-page/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
│   └── interface-contract.md
├── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
└── analysis.md          # The report of /speckit-analyze, with its findings and their resolution
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, theme script, metadata
│   └── (public)/
│       └── page.tsx            # The landing page (the only route of this feature)
├── components/
│   └── ui/                     # shadcn/ui primitives owned by the repository
├── features/
│   └── landing/
│       ├── content.ts          # The content of the page, typed, in Mexican Spanish
│       ├── sections/           # Header, features, groups, closing actions
│       ├── theme/
│       │   ├── theme-script.tsx# The blocking script that applies the stored theme
│       │   └── theme-toggle.tsx
│       └── video/
│           └── header-clip.tsx # The clip of the header and its poster
├── lib/
│   ├── config.ts         # The configuration of the application, validated at startup
│   └── observability/    # The structured logging and the observation of the project
└── styles/
    ├── globals.css       # Tailwind v4 theme with the tokens of DESIGN.md
    └── print.css         # The printed version of the page

public/
├── media/
│   ├── landing-header-clip.mp4 # The rendered clip (build-time artifact)
│   └── landing-header-poster.png # The still image used as fallback

remotion/
├── composition/         # The source of the clip, reproducible and editable
└── ...

tests/
├── unit/                # Vitest and Testing Library
├── e2e/                 # Playwright, including the accessibility scan
└── fixtures/

docs/
├── design/
│   └── screens/         # The reviewed screens of this feature, brought back from Stitch
└── reviews/             # The review record of every pull request

lighthouse.config.js     # The audit of the performance, with the budgets of the constitution
vercel.json              # The deployment of the page
```

**Structure Decision**: a single Next.js application at the root of the repository,
with the three cores separable inside `src/features` as they arrive. The landing page
is its own feature module (`src/features/landing`), because it belongs to no core:
it is public and it is not scoped to a private development. The shadcn/ui primitives
live in `src/components/ui` so that every later feature reuses them. The repository
holds no code today, so this feature scaffolds the application and the CI pipeline
that the constitution requires. The theme file lives in `src/styles/globals.css`, the
only place where the tokens of DESIGN.md are written, and the printed version of the
page lives in `src/styles/print.css`.

**Structure Decision**: a single Next.js application at the root of the repository,
with the three cores separable inside `src/features` as they arrive. The landing page
is its own feature module (`src/features/landing`), because it belongs to no core:
it is public and it is not scoped to a private development. The shadcn/ui primitives
live in `src/components/ui` so that every later feature reuses them. The repository
holds no code today, so this feature scaffolds the application and the CI pipeline
that the constitution requires.

## Phase 0 research

The findings are in [research.md](./research.md): the fifteen decisions that the
specification leaves to the planning phase, each with the reason and the alternatives
that were evaluated.

## Phase 1 design

- The content model, the theme preference and the absence of persistent entities are
  in [data-model.md](./data-model.md).
- The public route, the two actions, the theme contract, the clip contract and the
  accessibility contract are in [contracts/interface-contract.md](./contracts/interface-contract.md).
- The runnable validation guide is in [quickstart.md](./quickstart.md).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

None. No principle of the constitution is violated by this plan, so there is nothing
to justify here.
