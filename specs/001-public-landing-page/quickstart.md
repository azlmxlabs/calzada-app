# Quickstart: Public Landing Page

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22

This guide is the validation of the public landing page. It states what is needed to
run it, what is run, and what must be observed for the feature to be accepted. It is
a run guide, not an implementation guide: the code lives in the tasks.

---

## Prerequisites

| Requirement | Version | How to check |
| --- | --- | --- |
| Node.js | 22 LTS | `node --version` |
| npm (or pnpm) | 10 or later | `npm --version` |
| Git | any | `git --version` |
| A Supabase project | — | Not required for this feature: the landing page reads no data |
| A Vercel account | — | Not required to validate locally; required to publish |

Nothing else is needed. The page is public and does not touch the database, so the
validation runs without any secret.

## Install and run

```bash
# From the root of the repository
npm install
npm run dev            # the landing page is served at http://localhost:3000
```

The production build, which is what the performance budget is measured on:

```bash
npm run build
npm run start
```

## The automated checks

```bash
npm run lint           # ESLint 9, must report no error
npm run format:check   # Prettier 3, must report no file out of format
npm run test           # Vitest 4 with Testing Library, unit and component scenarios
npm run test:e2e       # Playwright, the journeys of the specification and the axe scan
npm run audit:deps     # the dependency audit of the pipeline
```

The clip of the header is rendered from its composition, and it is committed as an
artifact:

```bash
npm run render:clip    # writes public/media/landing-header-clip.mp4 and its poster
```

## The acceptance journeys

Each journey comes from a scenario of the specification. The observation column states
what must be seen.

### 1. The visitor understands the product (US1, SC-001, SC-002)

```bash
npm run test:e2e -- --grep "understands the product"
```

**By hand**: open `http://localhost:3000` at a width of 1280 pixels, without
scrolling, and confirm that the headline says what Calzada App is and that the
supporting text says who it serves. Repeat with the movement turned off (the
`prefers-reduced-motion` option of the operating system, or the emulation of the
browser): the same content must be there.

### 2. The visitor names a task of the product (US2, SC-002, SC-004)

```bash
npm run test:e2e -- --grep "features"
```

**By hand**: confirm that the features are grouped into the three groups — what the
administrator does, what the committee of neighbors does, and what the resident sees —
that every feature is a real capability, that the page says that the product offers
more than what it shows, and that the page says that every person sees only what
belongs to their private development.

### 3. The visitor finds the two actions, and pressing them changes nothing (US3, FR-023, SC-003)

```bash
npm run test:e2e -- --grep "two actions"
```

**By hand**: with the browser console open, press the registration and the sign-in in
the header and in the closing block. The URL does not change, no request leaves the
browser, no dialog opens and the content of the page does not change. Repeat the same
with the keyboard alone (Tab until the action has the focus, then Enter and Space).

### 4. The page is readable on a phone and zoomed (US4, FR-014, SC-006)

```bash
npm run test:e2e -- --grep "320"      # the viewport of 320 pixels
npm run test:e2e -- --grep "zoom"     # the zoom of 200 percent
```

**By hand**: narrow the window to 320 pixels: the content does not scroll sideways and
every action stays usable. Zoom to 200 percent: the content is still readable and no
action is cut.

### 5. The theme follows the system and remembers the choice (FR-021, FR-022)

**By hand**: set the operating system to the dark theme and open the page: it comes
dark. Switch to the light theme with the switch of the page, reload: it stays light,
in the same browser. Set the storage to an unrecognized value and reload: the page
falls back to the preference of the system and is never without a theme.

### 6. The clip of the header (FR-010, FR-011, FR-012)

**By hand**: open the page and do nothing: the still image is shown and no video file
is requested. Scroll or click once: the clip starts, silently, and loops, and a
visible control appears to pause it. Press that control with the mouse and with the
keyboard: the animation stops on the frame it shows, the control lets the person
start it again, and the page stays complete. With the movement turned off: the clip
never starts and the still image stays.

### 7. The accessibility of the page (FR-013, SC-005, principle VI)

```bash
npm run test:e2e -- --grep "accessibility"   # the axe scan, must report zero serious and zero critical
npm run lighthouse -- http://localhost:3000    # the budgets of the constitution
```

**By hand**: walk the page with the keyboard only, from the top to the footer, and
confirm that the focus is always visible, that the order is logical, and that every
action can be pressed. Then turn the movement off and walk the page again: the same
content and the same actions are there, in the same place (SC-007).

### 8. The performance of the page (FR-017, SC-009, principle IX)

```bash
npm run build
npm run lighthouse -- http://localhost:3000
```

The budgets that must hold on a production build under simulated mobile throttling:

| Metric | Budget |
| --- | --- |
| Largest Contentful Paint | 2.5 s or less |
| Interaction to Next Paint | 200 ms or less |
| Cumulative Layout Shift | 0.1 or less |
| Total Blocking Time | 200 ms or less |
| Lighthouse Performance | 90 or more |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 90 or more |

### 9. The privacy of the page (FR-016, SC-008)

**By hand**: open the network panel, load the page and walk it completely. No request
leaves the browser except the documents, the styles, the scripts, the self-hosted font
and the media of the header. No cookie is set, and no value of a private development
or of a person appears in the page, in the markup, or in any request.

## The design review

The screens of this feature are reviewed in Stitch before the code is written, as the
design gate of the constitution requires. The artifacts of the review are brought back
into `docs/design/screens/`, and the orphan screens of the previous feature 001 are
removed in the same task.

## What the acceptance of the feature requires

- The unit, end-to-end and regression scenarios of the tasks pass.
- The automated accessibility scan reports zero serious and zero critical violations,
  and the Lighthouse accessibility score is 100.
- The Lighthouse performance and best practices scores are inside the budget.
- The page carries no English string, and the vocabulary of the constitution is used as
  it is written there.
- The screens of the feature were reviewed in Stitch against the specification and
  against the accessibility rules, and the reason of any regeneration is recorded.
- The review record of the pull request states that the author performed the review
  against every quality gate, as the solo operation rule requires.
