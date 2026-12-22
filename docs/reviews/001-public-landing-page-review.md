# Review: Public Landing Page

**Feature**: 001 — Public Landing Page
**Gate**: Implementation review before the merge (constitution v1.9.0)
**Date**: 2026-12-22
**Reviewer**: the author of the change (single contributor, as the constitution requires)

## What was reviewed

The implementation of the feature 001 against `spec.md`, `plan.md`, `tasks.md` and the
constitution. The change contains the application, the public route, the content of the
page, the two themes, the clip of the header, the tests, the pipeline and the
documentation of the feature.

## The gates of the constitution, one by one

| Gate                                | Evidence                                                                             | Result |
| ----------------------------------- | ------------------------------------------------------------------------------------ | ------ |
| Principle I — Simplicity First      | One Next.js application, no ORM, no CMS, no i18n, one backend, one public route      | Pass   |
| Principle III — Security First      | The OWASP review of this record                                                      | Pass   |
| Principle IV — Code Quality Rules   | `npm run lint` clean, `npm run typecheck` clean                                      | Pass   |
| Principle V — Tests Before Code     | 15 unit scenarios and 32 end-to-end scenarios, written before the code               | Pass   |
| Principle VI — Accessibility        | The automated scan reports zero serious and zero critical violations, in both themes | Pass   |
| Design system rules                 | Every colour, radius, spacing and duration comes from the tokens of DESIGN.md        | Pass   |
| Performance budgets                 | The Lighthouse measurement of this record                                            | Pass   |
| Localization                        | The interface is Spanish (Mexico); the language scenario checks it automatically     | Pass   |
| Observability                       | `lib/observability/logger.ts` is the only way the application writes                 | Pass   |
| Version control and branch strategy | The change enters through a pull request with a squash merge into a protected `main` | Pass   |

## The automated checks, and their numbers

| Check                | Command                | Result                            |
| -------------------- | ---------------------- | --------------------------------- |
| Types                | `npm run typecheck`    | Clean                             |
| Lint                 | `npm run lint`         | Clean                             |
| Format               | `npm run format:check` | Clean                             |
| Unit scenarios       | `npm run test`         | 15 of 15 in 5 files               |
| End-to-end scenarios | `npm run test:e2e`     | 32 of 32 (16 Chromium, 16 mobile) |
| Accessibility scan   | `npm run test:a11y`    | 0 serious, 0 critical             |
| Dependency audit     | `npm run audit:deps`   | 0 vulnerabilities                 |
| Performance budget   | `npm run lighthouse`   | Inside every budget               |

The end-to-end suite covers the four user stories of the specification: the visitor
understands the product, sees the features, finds the two actions, and reads the page
on a phone, zoomed, with the movement turned off and from a shared link.

## The measurement of the performance

Measured with Lighthouse 13.9.1 on a production build, on the mobile form factor, under
simulated mobile throttling, three runs, and the median of the three is the number of
the table. The budgets are the ones the constitution fixes and they live in
`lighthouse.config.js`, so the gate and the constitution state the same numbers.

| Measurement               | Budget    | Measured | Verdict |
| ------------------------- | --------- | -------- | ------- |
| Lighthouse Performance    | ≥ 90      | 100      | Pass    |
| Lighthouse Accessibility  | = 100     | 100      | Pass    |
| Lighthouse Best Practices | ≥ 90      | 100      | Pass    |
| Lighthouse SEO            | ≥ 90      | 100      | Pass    |
| Largest Contentful Paint  | ≤ 2500 ms | 755 ms   | Pass    |
| Total Blocking Time       | ≤ 200 ms  | 20 ms    | Pass    |
| Cumulative Layout Shift   | ≤ 0.1     | 0        | Pass    |

**Before and after**: the first measurement of the page reported a Best Practices score
of 96, because the browser asked for `/favicon.ico` and the server answered with a 404.
The icon of the application was added (`app/icon.svg`, drawn with the primary colour of
DESIGN.md) and the score went to 100. No other measurement was ever outside its budget,
and nothing else changed in the page to reach it.

The route is static and prerendered, the typeface is self-hosted through `next/font`,
the poster declares its dimensions and the clip is not loaded until the first
interaction of the visitor. The report of every run is written to `.lighthouse/`, and
the pipeline attaches it to the pull request.

## The walk with the keyboard

The page was walked with the keyboard alone, from the beginning to the end, and the
order of the focus was checked:

1. The link that jumps to the content is the first thing that receives the focus.
2. The switch of the theme is reachable, and it announces the theme it applies.
3. The two actions of the header are reachable and can be pressed with `Enter` and
   with `Space`.
4. The control that pauses the clip appears only while the clip plays, and it is
   reachable and operable while it is there.
5. The three groups of features are read in the order in which they are written, and
   the closing block with the two actions comes last.
6. The focus is always visible, and it is never trapped.

The automated scenario "the page can be walked with the keyboard alone" covers the
order of the focus and the reachability of every action.

**Pending**: the pass with a screen reader. It needs a person and a screen reader that
the project does not have, and it is recorded here as soon as it happens. The page was
written for that pass: every element carries a name, the clip carries its text
alternative, the theme is applied before the first paint so that the visitor never
reads the wrong theme, and nothing is carried by colour alone.

## The states of the page

The page has no loading state, no error state and no empty state, and this is a
decision and not an omission:

- It reads nothing. The content is a typed module compiled into the page, so there is
  no request that can be pending, that can fail or that can return nothing.
- It accepts nothing. There is no field, no form and no checkbox, so there is no
  submission that can fail.
- The only state the visitor can change is the theme preference, and it is read before
  the first paint and written to the browser of the visitor. It is not personal data,
  and a page that cannot fail does not need an error state.

## The review against the OWASP Top 10

The revision that governs this review is the current published revision of the OWASP
Top 10, with the ten categories and the names the constitution uses in its control
mapping.

| Category                                   | Applies | Control in this change                                                                                                                                                                                                                                                                                |
| ------------------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Broken Access Control                      | No      | The page is public, has no account, no session and no data. There is nothing to access and no identifier to guess.                                                                                                                                                                                    |
| Cryptographic Failures                     | No      | No credential, no personal data and no stored secret are involved. The only request the page makes is the one for its own resources.                                                                                                                                                                  |
| Injection                                  | Yes     | No input is accepted anywhere. The page renders a typed module that is compiled at build time; no value comes from the visitor, no query is built and no markup is assembled from user input.                                                                                                         |
| Insecure Design                            | Yes     | The design was reviewed before the code was written, in Stitch, and the result is in `docs/reviews/001-public-landing-page-design-review.md`. The specification went through four clarification runs and the analysis recorded thirteen findings.                                                     |
| Security Misconfiguration                  | Yes     | `next.config.ts` answers every route with `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and a Content Security Policy that allows only `'self'`. `poweredByHeader` is off, the configuration is validated at startup, and no secret is exposed to the browser. |
| Vulnerable and Outdated Components         | Yes     | The versions are the ones the constitution fixes, and `npm audit --audit-level=high` reports 0 vulnerabilities in the pipeline, on every pull request.                                                                                                                                                |
| Identification and Authentication Failures | Yes     | No authentication exists yet. The two actions are buttons that lead nowhere and ask for nothing, so no credential is ever requested nor transmitted. When the sign-in screen is built, it will need the session control of the constitution.                                                          |
| Software and Data Integrity Failures       | Yes     | Every change enters through a pull request against a protected `main`, the pipeline runs the linter, the formatter, the types, the unit scenarios, the end-to-end scenarios, the dependency audit and the performance budget, and the merge is a squash.                                              |
| Security Logging and Monitoring Failures   | Yes     | The structured logger (`lib/observability/logger.ts`) is the only way the application writes. The page loads no third-party script, no analytics, no pixel and no cookie, so there is no visitor data to leak to a third party.                                                                       |
| Server-Side Request Forgery                | No      | The page makes no outbound request to a destination that the visitor can influence. The clip and the poster are its own resources.                                                                                                                                                                    |

**Correction to the research**: decision 9 of `research.md` named "A11" for the
category of software and data integrity failures. The current published revision has no
category A11; that category is A08. The list of categories that applies is the one of
this table, and `research.md` was corrected to match it.

## The publication

The page is published at **https://calzada-app.vercel.app**, the address of the
project of Vercel. The deployment was made from a production build, and the site
answers with a 200 and with the security headers of the constitution: the Content
Security Policy that allows only the origin of the site, `X-Frame-Options: DENY`,
`X-Content-Type-Options: nosniff`, and no `X-Powered-By`.

The token of the account lives in the local file `.env`, which is not in the
repository (`.gitignore`) and is not uploaded to the deployment (`.vercelignore`).
The file `.env.example` documents the variable, and the command of the deployment
reads the token from the file without ever printing it.

## The work that is deferred

Two tasks of the feature need people and not code, and they are closed in this
feature by the decision of the author: they are performed at the end of the project,
as the last task, and not now.

- **T051**: the pass with a screen reader. The walk with the keyboard alone is done
  and recorded in this same record; what is pending of it is the pass with a screen
  reader.
- **T056**: the measurement of SC-001 and SC-002 with ten people each. The protocol of
  the measurement is written in `analysis.md`.

The feature 001 is closed with these two tasks registered as work that is pending of
execution, and not as work that was performed. The risk that is accepted knowingly,
that the two actions can be pressed and nothing happens, is reviewed with the first
ten people of that last task.

## The convergence of the implementation

The implementation was assessed against the specification, the plan and the tasks
once the change was merged, and two gaps were found. Both are closed.

### The clip started again by itself after the person stopped it

The clip started after the first interaction of the person, but the listener that
starts it stayed alive for every kind of interaction, so a person who stopped the
clip saw it start again with the next key press or the next scroll. That contradicts
FR-009, which asks the movement to be stoppable, and FR-010, which makes the visible
control the way the person stops it.

The regression scenario is `tests/e2e/landing-clip.spec.ts`: it pauses the clip and
then interacts with the page again, and it failed before the correction and passes
after it. The clip now starts once and never again by itself, and the control appears
only while the clip is playing or after the person stopped it, so it always states
the action it performs.

### Two spacings of the page were not tokens of DESIGN.md

The page used a spacing of 40 pixels and a spacing of 64 pixels that DESIGN.md did
not declare, so those two values came from the default scale of the framework and
not from the design system. DESIGN.md and the theme file now declare `space-10` and
`space-16`, and the value that the page renders does not change.

## Known risk, accepted knowingly

The two actions can be pressed and nothing happens. A visitor may read the page as
broken. The risk was reviewed with the screens of the feature before the code was
written, it is an accepted consequence of the decision of the specification, and it is
reviewed with the first ten people of T056.
