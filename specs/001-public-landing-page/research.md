# Research: Public Landing Page

**Phase**: 0 — Outline and Research
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md), [plan.md](./plan.md), `.specify/memory/constitution.md`
(v1.9.0), `DESIGN.md` (v1.0.0), `docs/design/README.md`, `docs/design/screen-prompt-template.md`

Every unknown of the Technical Context was resolved here. Each decision states what was
chosen, why it was chosen, and what else was evaluated. No decision contradicts the
specification or the constitution.

---

## Decision 1 — The page is a static route of the Next.js application

**Decision**: The landing page is the route `/` of the Next.js 16 application, rendered
as a static route at build time. It reads no data, so it is prerendered and served as
static content.

**Rationale**: The page is public, it reads nothing from the database, and it has no
account. Prerendering it removes the request to the server on every visit, which is
the cheapest way to meet the performance budget of the constitution on a cellular
connection, and it removes the possibility of leaking data.

**Alternatives considered**: A server-rendered route with a request on every visit
(rejected: it pays a network round trip for content that never changes). A separate
marketing site in another application (rejected: two deployments, two pipelines and two
design systems for one product; the constitution keeps one backend and one design
language).

## Decision 2 — The theme is switched without a theme library

**Decision**: The two themes are implemented with CSS custom properties taken from
`DESIGN.md`, a `data-theme` attribute on the `<html>` element, and a small inline
script that runs before the first paint to apply the stored choice or the preference of
the operating system. The choice is written to `localStorage` under a single key. No
third-party theme library is added.

**Rationale**: A theme library would do the same work with a dependency, and the
constitution forbids a new dependency that is not justified in the task. The inline
script is the standard way to avoid the flash of the wrong theme, and it is a few
lines. The two themes differ only in the values of the tokens, which is exactly what
`DESIGN.md` describes.

**Alternatives considered**: `next-themes` (rejected: a dependency for one attribute
and one key). Two separate stylesheets (rejected: the tokens would be duplicated and
would drift from DESIGN.md). Dark mode by media query alone (rejected: the
specification requires a switch and the memory of the choice).

## Decision 3 — The movement is CSS, and it disappears with the preference of the operating system

**Decision**: Every animation of the page is a CSS transition or keyframe animation
declared with the motion tokens of `DESIGN.md` (`motion-fast`, `motion-base`,
`motion-slow`, `easing-standard`). The whole page is wrapped in the
`prefers-reduced-motion` media query, where every duration and every transform is
reduced to zero. No motion library is added.

**Rationale**: The constitution requires the movement to respect the preference of the
operating system, and the specification requires the page to be complete without it.
CSS with a media query is the simplest sufficient solution, and it keeps the bundle
small, which the performance budget cares about.

**Alternatives considered**: Framer Motion (rejected: a dependency for two or three
transitions). JavaScript-driven animation (rejected: more code, and it fights the
media query instead of being governed by it).

## Decision 4 — The clip of the header is produced with Remotion, as a committed artifact

**Decision**: The clip is authored as a Remotion composition in the repository
(`remotion/`) and rendered at build time into `public/media/landing-header-clip.mp4`,
with `public/media/landing-header-poster.png` as its still image. Remotion is a
development dependency only and never reaches the bundle of the application.

**Rationale**: The constitution requires the clip to be silent, abstract, free of any
screen of the product and of any data of a person, and to have a still image as its
fallback. A composition kept in the repository is reproducible, reviewable and editable
by anyone, which a binary that nobody can open is not. Remotion renders React, and
React is already the language of the project, so the clip is made of the same
components and the same tokens as the page.

**Alternatives considered**: A stock video (rejected: the specification forbids
imagery that is not made for this product, and it cannot be changed without a new
asset). A canvas animation drawn in the browser (rejected: it competes with the page
for the main thread and it cannot honour the poster fallback). An AI-generated video
(rejected: it is not reproducible, it cannot be reviewed against the tokens, and the
clip has to be editable).

## Decision 5 — The clip plays after the first interaction, never on its own

**Decision**: The header shows the still image. The clip starts the first time the
person does anything on the page — a click, a tap, a scroll or a key press — and then
it loops silently. While it plays, the page shows a visible control that pauses it,
because FR-009 forbids a movement that goes on for more than five seconds without the
person being able to stop it. If the operating system asks for reduced motion, the
clip never plays and the still image stays.

The control was decided by the person on 2026-12-22, when the analysis of the feature
found the conflict between the loop of the clip and FR-009.

**Rationale**: FR-011 forbids the video from starting on its own before the person has
interacted with the page, and FR-009 requires the page to respect the preference of
the operating system. Waiting for the first interaction satisfies both, and it is the
behaviour browsers already expect from a decorative clip. The video element carries
`muted`, `playsinline` and `loop`, so no sound is ever played and it never takes
the page out of full screen on a phone.

**Alternatives considered**: Autoplay with `muted` (rejected: it contradicts FR-011).
Playing on hover only (rejected: it excludes touch devices and keyboard users). A
visible control to start the clip (rejected: the specification says the clip is
decoration and the page must not carry controls that are not needed).

## Decision 6 — The content of the page is a typed module in the repository

**Decision**: The text of the page, the curated features and the grouping by the
three groups live in `features/landing/content.ts`, as typed constants in Mexican
Spanish. There is no content management system and no translation framework.

**Rationale**: The page is one page, in one language, and its content changes with a
pull request. A CMS would be a service to run, to secure and to pay for, and an
internationalization library would be needed for a single language. The constitution
asks for the fewest moving parts and the fewest new concepts.

**Alternatives considered**: A CMS (rejected: not justified by one page). A JSON file
loaded at runtime (rejected: it adds a request for content that can be compiled in,
and it loses the type checking). A translation library (rejected: one language).

## Decision 7 — The two actions are real buttons that lead nowhere, and they say so

**Decision**: The registration and the sign-in are rendered as `<button type="button">`
elements with the appearance of the other actions of the page. Pressing them does
nothing: no navigation, no request, no dialog and no change of content. The component
carries a comment explaining that they are connected to the screens of the
registration and the sign-in when those specifications are implemented.

**Rationale**: The specification (FR-023, and the clarification run of 2026-12-22)
requires the two actions to look like the other actions, to be operable with the
keyboard alone, and to lead nowhere. A link to a route that does not exist would
produce a 404 and would break the promise of the page; a button that does nothing
keeps the promise and keeps the page whole.

**Alternatives considered**: A disabled button with a visible notice (rejected: the
person decided against it; the actions must look like the other actions). A link to a
page that is not built yet (rejected: it violates FR-023). Leaving the two actions
out until the screens exist (rejected: it contradicts FR-006 and FR-023).

**Known risk**: a visitor may read the page as broken. The risk is accepted knowingly
and it is reviewed with the screens of the feature, in Stitch, before the code is
written.

## Decision 8 — The page carries no third-party script and no tracking

**Decision**: The page loads no analytics, no tag manager, no chat widget, no font
from a third party and no pixel of any kind. The typeface is Inter, loaded through
`next/font` so that no request leaves the visitor's browser for it.

**Rationale**: The specification puts the tracking of the visitor out of scope and
asks for the page to ask for no personal data. A third-party script would also slow
the first paint and would add an external dependency to the security review of the
principle III.

**Alternatives considered**: Vercel Analytics (rejected: it is tracking, and it is out
of scope). A cookie banner for a page with no cookies (rejected: there is nothing to
consent to).

## Decision 9 — The review against the OWASP Top 10 of this feature is short and is written down

**Decision**: The task record of this feature states which categories of the OWASP
Top 10 apply and which do not, and why. The applicable ones are injection (A03),
insecure design (A04), security misconfiguration (A05), vulnerable and outdated
components (A06), identification and authentication failures (A07), software and data
integrity failures (A08) and logging and monitoring failures (A09); the others do not
apply to a public page with no input, no account and no data. The controls in place
are: no input is accepted, no query is written, the only headers that are set are the
security headers of the framework, the versions are audited in the pipeline, and the
only storage is the theme preference, which is not personal data.

**Rationale**: The constitution asks the review to identify the categories and
confirm the controls, not to paste the reference.

**Alternatives considered**: A generic security section copied from a template
(rejected: it says nothing about this change).

## Decision 10 — The accessibility of the page is verified automatically and by hand

**Decision**: The automated scan (axe, through Playwright) runs on the landing route in
continuous integration and MUST report zero serious and zero critical violations. The
keyboard path of the page is walked by hand before the merge and recorded in the task
record: the header, the theme switch, the two actions, the feature list and the
footer. The page is also checked with the screen reader once per release cycle.

**Rationale**: The constitution asks for both, and the specification asks for a
Lighthouse accessibility score of 100. The keyboard path is written down because the
automated scan does not cover the order of the focus.

**Alternatives considered**: The automated scan alone (rejected: it does not verify
the order of the focus, nor that the two actions are reachable). A manual review alone
(rejected: it is not repeatable, and it does not cover the states).

## Decision 11 — The performance of the page is protected by the way it is built

**Decision**: The route is static; the typeface is loaded with `next/font` and the
font file is self-hosted; the poster image declares its dimensions to avoid a layout
shift; the video is not loaded until the first interaction; the clip is short and has
no audio track; and the page is measured with Lighthouse in continuous integration on
a production build under simulated mobile throttling, with the budgets of the
constitution as the gate.

**Rationale**: The constitution sets the budgets and the evidence. The decisions above
are the ones that actually move the numbers on a cellular connection.

**Alternatives considered**: Optimizing the clip after the measurement (rejected: the
measurement decides what is optimized, and a short abstract clip is already small).
Loading the video eagerly (rejected: it competes with the first contentful paint for
bandwidth).

## Decision 12 — The tests are written before the code

**Decision**: The unit scenarios cover the behaviour of the components (the theme
toggle, the theme script, the header clip and the placeholder actions). The end-to-end
scenarios cover the four user stories of the specification: the visitor understands the
product without scrolling and with the motion off, the visitor names a task of the
product, the visitor finds the two actions and pressing them changes nothing, and the
visitor reads the page at 320 pixels and at 200 percent zoom. The regression scenarios
cover the defects found in the review of the screens. Every scenario is written in
plain language, in the form "Given, when, then", taken from the specification.

**Rationale**: The principle V requires the scenarios to be defined and observed to
fail before the implementation is written.

**Alternatives considered**: Testing only the end-to-end journey (rejected: it is
slow and it does not locate the defect).

## Decision 13 — The repository is scaffolded in this feature

**Decision**: This feature creates the Next.js 16 application, the Tailwind v4 theme
file with the tokens of DESIGN.md, the shadcn/ui primitives the page uses, the
linting, the formatter, the test runners and the continuous integration pipeline with
the required status checks. The landing page is the first route of that application.

**Rationale**: The repository holds documentation only, and the constitution requires
the pipeline, the lint, the format, the dependency audit and the accessibility scan to
be required status checks of the protected branches. The scaffolding has to be done
somewhere, and doing it inside the first feature keeps the history linear and shows
the real state of the project.

**Alternatives considered**: A separate scaffolding feature before the landing
(rejected: it delays the first visible result and splits the first review into two).

## Decision 14 — The screens of the feature are produced in Stitch, between the analysis and the implementation

**Decision**: The screens of the landing page are generated in the canonical Stitch
project (`projects/13127366708622671628`) against the design system synchronized with
DESIGN.md (`assets/b369ef3322164e7bae1875cc885b12c6`), with the prompt template of
`docs/design/screen-prompt-template.md`, after `/speckit-analyze` and before
`/speckit-implement`. The screens are reviewed against the accessibility rules of the
principle VI and against the specification, and they are brought back into
`docs/design/screens/` as artifacts. The HTML exported by Stitch is never committed as
production code, and no task depends on the identifier of a screen.

**Rationale**: This is what the constitution v1.9.0 requires, and it is what the
documentation of the design workflow already describes. The decision to place the
screens here, rather than before the tasks, is already recorded in the constitution.

**Alternatives considered**: Writing the screens before the tasks (rejected: the
constitution v1.9.0 moved them for this exact reason). Generating the screens from
the implementation (rejected: it is a review artifact, not a generator).

**Note**: the screens and the artifacts of the previous feature 001 (the registration
of a private development) are still in `docs/design/` and are now orphans. They are
removed in the task that produces the screens of this feature, together with the
correction of `docs/design/README.md` and `docs/design/screen-prompt-template.md`,
which still describe them.

## Decision 15 — The landing page does not open a door to the application

**Decision**: The page is served at the root of the domain and it is the only route
that does not require an account. The routes of the three cores will live under
`/(app)` with their own authentication, and the public registration and the sign-in
will arrive with their own specifications. The landing page does not link to a route
that does not exist.

**Rationale**: It keeps the promise of the page and it leaves the structure ready for
the specifications that follow, without guessing how the application will be organized.

**Alternatives considered**: Publishing the landing under `/landing` (rejected: it
is the front door of the product, it belongs at the root). Linking to the future
routes with a placeholder (rejected: FR-023 forbids it).
