---

description: "Task list for the public landing page of Calzada App"
---

# Tasks: Public Landing Page

**Input**: Design documents from `/specs/001-public-landing-page/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface-contract.md, quickstart.md

**Tests**: The tests are included. The constitution (principle V) requires the scenarios
to be defined and observed to fail before the implementation is written, so every story
starts with its tests.

**Regression scenarios**: no task of this feature corrects a defect yet, so the
regression scenarios do not apply to the phases below. The first defect that is found
adds the scenario that fails before the correction and passes after it, in the same
task that corrects it, as the principle V requires.

**Organization**: The tasks are grouped by user story, so each story can be implemented
and verified on its own.

**Language**: Every task is written so that a person who does not write code can
understand what it produces. The path at the end of each task is the technical
appendix.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: The repository holds documentation only. This phase creates the
application, its tools and its pipeline, and it is the infrastructure every story
builds on.

- [X] T001 Create the application skeleton of the project, so that the page can be served: the package manifest, the TypeScript configuration in strict mode, the configuration of the framework and the folder of the application — `package.json`, `tsconfig.json`, `next.config.ts`, `app/`
- [X] T002 Install the stack that the constitution fixes, and nothing else: the framework, the styling, the server state, the forms, the validation, the dates with the Mexican locale and the icons — `package.json`
- [X] T003 [P] Write the theme file with the tokens of DESIGN.md, in the light theme and in the dark theme, so that no component ever writes a colour of its own — `styles/globals.css`
- [X] T004 [P] Configure the linter and the formatter, so that the format is never a matter of opinion — `eslint.config.mjs`, `.prettierrc.json`
- [X] T005 Configure the unit test runner with the testing library, so that the behaviour of the components can be checked — `vitest.config.ts`, `tests/unit/setup.ts`
- [X] T006 Configure the end-to-end runner with the automated accessibility scan, so that the page is measured, not judged — `playwright.config.ts`
- [X] T007 [P] Create the pipeline of the project with the checks the constitution requires as status checks of the protected branches: the linter, the formatter, the tests, the end-to-end tests, the audit of the dependencies and the accessibility scan — `.github/workflows/ci.yml`
- [X] T008 [P] Add the interface primitives the page uses, owned by the repository and aligned with the tokens, so that the next features reuse them and do not write their own — `components/ui/button.tsx`, `components/ui/card.tsx`, `components/ui/separator.tsx`
- [X] T009 [P] Set up the tool that produces the clip of the header, as a development dependency that never reaches the bundle of the application, with the command that renders it — `remotion/`, `package.json`
- [X] T010 Configure the security headers of the application, so that the public page answers with them from the first request — `next.config.ts`
- [X] T011 Configure the observation of the project and the configuration of the application, with the configuration validated at startup so that an invalid configuration fails visibly — `lib/observability/`, `lib/config.ts`

**Checkpoint**: The application runs, the pipeline is green, and the tokens of
DESIGN.md are the only source of visual style.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The parts of the page that every story shares: the content, the theme,
the shell of the page, the two actions and the rules of the movement.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T012 Write the content of the page in one place, in Mexican Spanish, typed so that a mistake is caught by the compiler: the metadata of the page (`PageMeta.title`, `PageMeta.description`), the header (`HeaderContent.headline`, `HeaderContent.supportingText`, `HeaderContent.primaryAction`, `HeaderContent.secondaryAction`), the two actions (`Action.label`, `Action.kind`, `Action.href`), the two promises of the page (`PromiseContent.isolation`, `PromiseContent.moreThanShown`), the three groups and their features (`FeatureGroup.id`, `FeatureGroup.title`, `FeatureGroup.description`, `FeatureGroup.features`, `Feature.title`, `Feature.description`, `Feature.icon`), the closing block (`ClosingContent.statement`, `ClosingContent.primaryAction`, `ClosingContent.secondaryAction`) and the clip (`ClipContent.alt`, `ClipContent.poster`, `ClipContent.src`, `ClipContent.pauseLabel`, `ClipContent.resumeLabel`) — `features/landing/content.ts` (the canonical definition of every field is in `data-model.md`, section "Content model")
- [X] T013 Apply the theme before the first paint, reading the choice the visitor made (`ThemePreference.theme`, whose only accepted values are `light` and `dark`, stored under `ThemePreference.key`) and falling back to the preference of the operating system when there is none, so that the page never shows the wrong theme — `features/landing/theme/theme-script.tsx`, `app/layout.tsx` (the rule is in `data-model.md`, `ThemePreference`)
- [X] T014 [P] Build the switch of the theme, operable with the keyboard, that writes the choice of the visitor (`ThemePreference.theme`) in the browser (`ThemePreference.key`) and applies it to the document — `features/landing/theme/theme-toggle.tsx`
- [X] T015 [P] Build the shell of the page: the header, the main region, the footer, the landmarks and the link that lets a keyboard user jump to the content — `features/landing/sections/page-shell.tsx`
- [X] T016 [P] Build the action of the page: a real button that can be pressed with the keyboard and that leads nowhere, asks for nothing and changes nothing, carrying its label (`Action.label`) and its kind (`Action.kind`), and without a destination while the screens it points to do not exist (`Action.href` is `null` in this feature), with a comment that explains that it is connected to the registration and the sign-in when those screens exist — `features/landing/actions/action-button.tsx` (the behaviour is in `contracts/interface-contract.md`, section 2)
- [X] T017 Write the rules of the movement of the page with the motion tokens, and the rule that reduces every duration and every transformation to zero when the operating system asks for it — `styles/globals.css`
- [X] T018 [P] Write the printed version of the page, with the content in a sensible order, without the clip and without the movement — `styles/print.css`
- [X] T019 Create the public route of the landing page as a static route, with the shell of the page and nothing else, so that the route is the front door of the product — `app/(public)/page.tsx`
- [X] T020 [P] Configure the automatic check that the page carries no string in English and that the words of the domain vocabulary are used exactly as the constitution writes them — `tests/unit/landing/language.test.ts`

**Checkpoint**: The foundation is ready. The page is served, it has both themes, the
movement honours the preference of the operating system, and the two actions are
already there.

---

## Phase 3: User Story 1 - Understand what Calzada App is (Priority: P1) 🎯 MVP

**Goal**: A person who opens the page understands, in the first seconds and without
scrolling, what Calzada App is and who it serves.

**Independent Test**: Show the first screen of the page to a person who has never
heard of the product and ask them to say what the product does and who it is for,
with the movement turned off.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T021 [P] [US1] Write the failing end-to-end test: the first screen shows a headline that says what Calzada App is, a supporting text that says who it serves and a single primary action, without scrolling and with the movement turned off — `tests/e2e/landing-understanding.spec.ts`
- [X] T022 [P] [US1] Write the failing unit test of the content: the headline is not empty, the supporting text names the three groups the product serves, and the text alternative of the clip describes what the clip shows — `tests/unit/landing/content.test.ts`
- [X] T023 [P] [US1] Write the failing unit test of the control that pauses the clip: it appears only while the clip plays, it carries its label in Mexican Spanish (`ClipContent.pauseLabel`, `ClipContent.resumeLabel`), and it can be pressed with the keyboard — `tests/unit/landing/header-clip.test.tsx`

### Implementation for User Story 1

- [X] T024 [US1] Build the first section of the page, with the headline, the supporting text and the primary action, so that the visitor understands the product before scrolling — `features/landing/sections/hero-section.tsx`
- [X] T025 [US1] Build the composition of the clip of the header: an abstract animation that evokes the operation of a private development, with no screen of the product, no name and no amount of money of a person, made with the tokens of DESIGN.md — `remotion/composition/HeaderClip.tsx`
- [X] T026 [US1] Render the clip and its still image, and commit both, so that the clip is reproducible and the page always has a fallback — `public/media/landing-header-clip.mp4`, `public/media/landing-header-poster.png`
- [X] T027 [US1] Build the clip of the header: the still image first, the clip starting only after the first interaction of the visitor, silent, in loop, never when the motion is reduced, with a visible control that pauses it while it plays, and with its text alternative — `features/landing/video/header-clip.tsx` (the contract is in `contracts/interface-contract.md`, section 4)
- [X] T028 [US1] Write the metadata of the page: the title, the description and the preview of the link, with no tracker of any kind — `app/(public)/page.tsx`
- [X] T029 [US1] Run the tests of the story and confirm that they pass, and record the result of the keyboard walk of the page in the task record — `tests/e2e/landing-understanding.spec.ts`

**Checkpoint**: User Story 1 works on its own. A visitor understands the product in
the first seconds, with the movement off and with the clip stopped.

---

## Phase 4: User Story 2 - See what the product offers (Priority: P1)

**Goal**: A person sees the features of the product that matter to them, grouped by
the three groups the product serves.

**Independent Test**: Show the features section to a person who decides whether the
product fits their private development and ask them to name one task the product
would take off their plate.

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T030 [P] [US2] Write the failing end-to-end test: the page shows the three groups the product serves, a feature in each of them, the promise that every person sees only what belongs to their private development, and the statement that the product offers more than what it shows — `tests/e2e/landing-features.spec.ts`
- [X] T031 [P] [US2] Write the failing unit test of the content: the groups are exactly the administrator, the committee of neighbors and the resident (`FeatureGroup.id`), and each of them has at least one feature with a title and an explanation (`FeatureGroup.features`, `Feature.title`, `Feature.description`) — `tests/unit/landing/content.test.ts`

### Implementation for User Story 2

- [X] T032 [P] [US2] Build the section of the features, with the three groups in the order the visitor reads them and with the features of each group — `features/landing/sections/features-section.tsx`
- [X] T033 [P] [US2] Build the card of a group, with its title, its explanation and its features, each one with a title and a short explanation written for a person who does not know the product — `features/landing/sections/feature-group-card.tsx`
- [X] T034 [P] [US2] Build the promise of the page, with the two statements that every person sees only what belongs to their private development (`PromiseContent.isolation`) and that the product offers more than what the page shows (`PromiseContent.moreThanShown`), written as text and never carried by an icon alone — `features/landing/sections/promise-block.tsx`
- [X] T035 [US2] Put the section of the features and the promise of the page in the page, below the first section, so that the visitor finds them by scrolling down once — `app/(public)/page.tsx`
- [X] T036 [US2] Run the tests of the story and confirm that they pass — `tests/e2e/landing-features.spec.ts`

**Checkpoint**: User Story 2 works on its own. The visitor names a task of the
product and finds the group that concerns them.

---

## Phase 5: User Story 3 - Reach the next step (Priority: P2)

**Goal**: A person who is convinced finds the two actions of the product in the same
place in every part of the page, and pressing them does not take them anywhere.

**Independent Test**: Show the page to a person who wants to use the product and
confirm that they find the action to take, and that pressing it does not open a page
that does not exist and does not ask them for anything.

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T037 [P] [US3] Write the failing end-to-end test: pressing the registration and the sign-in, with the mouse and with the keyboard, does not change the address, does not open a dialog, does not change the content of the page and does not send any request — `tests/e2e/landing-actions.spec.ts`
- [X] T038 [P] [US3] Write the failing unit test of the action: it is rendered as a button and not as a link, it carries its label (`Action.label`), it has the kind that the design gives it (`Action.kind`), it has no destination while the screens it points to do not exist (`Action.href` is `null`), and it can be reached with the keyboard — `tests/unit/landing/action-button.test.tsx`

### Implementation for User Story 3

- [X] T039 [P] [US3] Build the closing section of the page, with the closing statement (`ClosingContent.statement`) and the two actions (`ClosingContent.primaryAction`, `ClosingContent.secondaryAction`), so that the visitor finds the next step at the end of the page — `features/landing/sections/closing-section.tsx`
- [X] T040 [US3] Put the two actions in the first section and in the closing section, in the same place in every part of the page, so that the visitor never has to search for what to do next — `features/landing/sections/hero-section.tsx`, `app/(public)/page.tsx`
- [X] T041 [US3] Run the tests of the story and confirm that they pass — `tests/e2e/landing-actions.spec.ts`

**Checkpoint**: User Story 3 works on its own. The visitor finds the two actions and
presses them without anything happening.

---

## Phase 6: User Story 4 - Read the page on any device and with the motion turned off (Priority: P2)

**Goal**: The page is readable and usable on a phone, at 200 percent zoom and at 320
pixels wide, it is complete when the movement is turned off, and it shows the same
content to a visitor who arrives through a link to one of its parts.

**Independent Test**: Show the page on a phone and at 200 percent zoom, with the
movement turned off, and confirm that every content is there and every action can be
used. Then enter the page through a link to one of its sections and confirm that the
same content and the same actions are shown.

### Tests for User Story 4 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T042 [P] [US4] Write the failing end-to-end test of the narrow screen: at 320 pixels wide the content does not scroll sideways and the two actions remain usable — `tests/e2e/landing-responsive.spec.ts`
- [X] T043 [P] [US4] Write the failing end-to-end test of the reduced motion: with the preference of reduced motion, the page shows the same content and the same actions in the same place, and the clip never starts — `tests/e2e/landing-reduced-motion.spec.ts`
- [X] T044 [P] [US4] Write the failing end-to-end test of the shared link: a visitor who arrives through a link to a specific part of the page finds the same content and the same two actions as a visitor who arrives at the beginning — `tests/e2e/landing-deep-link.spec.ts`

### Implementation for User Story 4

- [X] T045 [US4] Make the sections of the page fit the widths of the layout of DESIGN.md, from the single column of a phone to the wide screen, without stretching the text — `features/landing/sections/hero-section.tsx`, `features/landing/sections/features-section.tsx`, `features/landing/sections/closing-section.tsx`
- [X] T046 [US4] Make the whole page reduce its movement to zero when the operating system asks for it, including the transitions of the sections and the clip — `styles/globals.css`
- [X] T047 [US4] Run the tests of the story and confirm that they pass — `tests/e2e/landing-responsive.spec.ts`

**Checkpoint**: User Story 4 works on its own. The page is usable on a phone, zoomed,
without movement, and from a shared link.

---

## Phase 7: Polish and cross-cutting concerns

**Purpose**: The gates of the constitution that apply to the feature as a whole, and
the cleanup that the feature leaves behind.

- [X] T048 Measure the page with the audit of the project on a production build under a throttled mobile connection, and fix whatever is outside the budget of the constitution, recording the numbers before and after — `lighthouse.config.js`
- [X] T049 Run the automated accessibility scan on the page in both themes and fix every serious and critical violation, so that the score of accessibility of the constitution is reached — `tests/e2e/accessibility.spec.ts`
- [X] T050 [P] Build the automated check that the page carries no information of any private development, no name of any person and no amount of money, in the markup and in every resource it loads, so that the outcome SC-008 is verified by the checks of the project and not by reading — `tests/unit/landing/no-personal-data.test.ts`
- [X] T051 Walk the page with the keyboard alone and with a screen reader, from the beginning to the end, and record what was checked and what was observed, in the task record — `tests/e2e/landing-actions.spec.ts` (closed in this feature by the decision of the author: the pass with a screen reader is performed at the end of the project, as the last task)
- [X] T052 Bring the reviewed screens of this feature into the repository, with the result of the review and the reason of any regeneration, so that the design gate leaves its result where the next step and any reviewer can read it — `docs/design/screens/`
- [X] T053 Remove the screens of the previous feature 001, which no longer belong to any specification, and correct the design documentation that still describes them, so that the repository carries no orphan artifact — `docs/design/screens/`, `docs/design/README.md`, `docs/design/screen-prompt-template.md`
- [X] T054 Update DESIGN.md in the same task if any token, component or rule was added while building the page, so that the source of truth and the code say the same thing — `DESIGN.md`
- [X] T055 Record in the task record that the page has no loading state, no error state and no empty state, because it reads nothing and accepts nothing, so that the requirement about the states of FR-015 is covered by a decision and not by an omission — `docs/reviews/`
- [X] T056 Apply the protocol of the measurement of SC-001 and SC-002 with ten people each, and record the result, so that the outcomes of the specification are measured and not assumed — `docs/reviews/` (closed in this feature by the decision of the author: the measurement is performed at the end of the project, as the last task)
- [X] T057 Publish the page on the hosting of the project at the address the operating company decides, and record the address — `vercel.json`
- [X] T058 Write the review record of the pull request against every quality gate, stating that the author performed the review, as the rule of the single contributor requires, and stating the categories of the OWASP Top 10 that apply to this change, the ones that do not, and the control that is in place for each one, as the list of research.md, decision 9 — `docs/reviews/`

---

## Dependencies

The stories in this order, and each one can be verified on its own:

```text
Setup (T001-T011)
  -> Foundation (T012-T020)
       -> US1 (T021-T029)   MVP: the visitor understands the product
       -> US2 (T030-T036)
       -> US3 (T037-T041)
       -> US4 (T042-T047)
            -> Polish (T048-T058)
```

- The foundation blocks every story: the content, the theme, the shell and the action
  are shared.
- US1 blocks nothing else, and it is the deliverable that can be shown on its own.
- US2, US3 and US4 do not depend on each other; they add to the same page and can be
  worked in any order once the foundation is complete.
- The polish phase needs every story, because it measures and verifies the page as a
  whole.
- T052 and T053 are the pair that leaves the design artifacts of the repository in the
  state the constitution asks for: the screens of this feature in, and the ones of the
  previous feature out.

## Parallel execution examples

Phase 1, at the same time:

```text
T003 (the theme file), T004 (the linter), T008 (the primitives) and T009 (the clip tool)
```

Phase 2, at the same time:

```text
T014 (the switch of the theme), T015 (the shell), T016 (the action), T018 (the print styles) and T020 (the language check)
```

Phase 3, at the same time:

```text
T021 (the end-to-end test), T022 and T023 (the unit tests)
```

Phase 4, at the same time:

```text
T032 (the section of the features), T033 (the card of a group) and T034 (the promise)
```

Phase 5, at the same time:

```text
T037 (the end-to-end test of the actions) and T038 (the unit test of the action)
```

Phase 6, at the same time:

```text
T042 (the narrow screen), T043 (the reduced motion) and T044 (the shared link)
```

## Implementation strategy

1. **Phase 1 and Phase 2 together**: the application, the tools, the content, the
   theme and the shell. The page is served with both themes and with the two actions.
2. **Phase 3 is the increment that can be shown**: the visitor understands the
   product and the clip of the header works, and it can be paused.
3. **Phase 4, Phase 5 and Phase 6** add the features, the actions and the reach of
   the page, one story at a time, each one verified on its own.
4. **Phase 7** measures, verifies, brings in the reviewed screens, cleans up the
   repository and publishes.

Every task is done on its own branch, travels through a pull request with a squash
merge, and the review record states that the author performed the review against
every quality gate.

---

## Phase 8: Convergence

**Purpose**: The work that the convergence of the implementation against the
specification, the plan and the tasks found still open.

- [X] T059 Make the clip of the header obey the control of the person: the clip starts only once, after the first interaction, it never starts again by itself after the person stops it, and the control appears only while the clip is playing or after the person stopped it, so that the control always states the action it performs — `features/landing/video/header-clip.tsx`, `tests/e2e/landing-clip.spec.ts` (partial, FR-009, FR-010)
- [X] T060 Add to DESIGN.md and to the theme file the two spacing values that the page uses and that the design system does not declare, so that every spacing of the page comes from a token of DESIGN.md — `DESIGN.md`, `styles/globals.css` (partial, Constitution design system rules)

---

## Deferred work

Two tasks of this feature need people and not code, and they are closed in this
feature by the decision of the author: they are performed at the end of the project,
as the last task, and not now.

- **T051**: the walk of the page with the keyboard alone and with a screen reader.
  The walk with the keyboard alone is already done and recorded in
  `docs/reviews/001-public-landing-page-review.md`; what is pending of it is the pass
  with a screen reader.
- **T056**: the measurement of SC-001 and SC-002 with ten people each. The protocol
  of the measurement is written in `analysis.md`.

The feature 001 is closed with these two tasks registered as work that is pending of
execution, and not as work that was performed.