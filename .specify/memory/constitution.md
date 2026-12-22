# Calzada App Constitution

**Project**: Calzada App — multi-tenant SaaS for private developments (privadas) and
apartment buildings (edificios departamentales) in Mexico
**Constitution version**: 1.9.0
**Status**: Approved
**Approved**: 2026-12-22
**Ratified**: 2026-12-22
**Last amended**: 2026-12-22

## Preamble

### Purpose

This constitution is the single, authoritative statement of the rules that govern how
Calzada App is designed, built, tested, reviewed, and delivered. It exists so that any
contributor — a human engineer, an AI agent, a contractor, or a future maintainer who
never spoke with the original team — makes decisions the same way, for the same reasons,
without relying on undocumented habits.

Its goals, in order of priority:

1. Protect residents. The platform handles money, personal data, and the operation of
   people's homes. Correctness and privacy outrank velocity and convenience.
2. Keep the product understandable. Residents, committee members, and administrators
   are non-technical. Every decision must reduce, or at least not increase, the number of
   concepts a user has to learn.
3. Make the work verifiable. A rule that cannot be checked is a slogan. Every principle
   below states what must be done and what evidence demonstrates it was done.
4. Make the work repeatable. Two people, or the same person six months later, must
   produce comparable results from the same task definition.

### Applicability

This constitution binds every artifact and every act of work on the project:

- Application source code, front end, back end, mobile or desktop clients, and scripts.
- User interface content, copy, and visual design.
- Data model, migrations, seed data, and fixtures.
- Application programming interfaces, events, and integration contracts.
- Infrastructure, deployment pipelines, environments, and configuration.
- Tests of every kind, test data, and test environments.
- Documentation, task definitions, and release notes.
- Contributions generated or assisted by AI tools, which are subject to exactly the same
  rules and to the same review expectations as human-written contributions.
- Third-party integrations, which MUST be held to the same security, privacy, and
  accessibility requirements as first-party code.

### Normative Language

The key words MUST, MUST NOT, REQUIRED, SHALL, SHOULD, SHOULD NOT, RECOMMENDED, and MAY
are to be interpreted as follows, and are used consistently throughout this document:

- MUST / MUST NOT — an absolute, non-negotiable requirement. A change that violates it is
  not eligible for merge or release. There is no such thing as an exception without a
  formal exception record under the exception process in the Governance section.
- SHOULD / SHOULD NOT — a strong recommendation. A deviation is acceptable only when the
  contributor records the reason in the task or the review, and the reason is credible.
- MAY — an optional choice, offered as an alternative that is equally conformant.
- Plain descriptive statements indicate intent and rationale, and are not testable
  requirements in themselves.

### Order of Authority

When instructions conflict, the following order of authority applies, from highest to
lowest:

1. This constitution.
2. The approved task definition and its acceptance criteria.
3. DESIGN.md for visual style, tokens, and interface components.
4. Architecture decision records and interface contracts.
5. Repository conventions, linters, and style guides.
6. Tool or model defaults, including AI assistant suggestions and generated code.

A lower level MUST NOT override a higher one. When an instruction at a lower level
conflicts with this constitution, the conflict MUST be raised rather than silently
resolved, and the task MUST be paused until the conflict is settled.

### Principle Index

The twelve principles are cumulative and equally binding. Each is followed by its
enforceable rules, the evidence that demonstrates compliance, and the rationale that
justifies it.

| # | Principle | Summary of the obligation |
| --- | --- | --- |
| I | Simplicity First | The simplest sufficient solution always wins. |
| II | No Ghost Tasks | No work without a defined, approved task. |
| III | Security First | Every change is reviewed against OWASP Top 10. |
| IV | Code Quality Rules | SOLID, DRY, KISS, and Clean Code, in that balance. |
| V | Tests Before Code | Scenarios are defined and tests fail before implementation. |
| VI | Accessibility for Everyone | WCAG 2.1 AA is part of the definition of done. |
| VII | Design Tokens Are the Source of Truth | DESIGN.md governs all visual style. |
| VIII | Information Security and Tenant Isolation | No private development can ever reach another's data. |
| IX | Performance Standards | Performance is measured, not assumed. |
| X | Language and Market | Spanish (Mexico) interface, English code. |
| XI | Necessary Comments | Critical logic carries an explanation of its intent. |
| XII | Version Control and Branch Strategy | Every change travels through a protected branch, a reviewed pull request, and a named release. |

A specification is not a document but a gate: it is written with the `/speckit-specify`
command and closed with it, and no feature advances while an open decision remains in
it. The rule is stated in full in the specification closure gate, in the development
workflow section.

## Core Principles

### I. Simplicity First (Simplicidad Ante Todo)

When two or more solutions exist for the same problem, the simplest one that fully
satisfies the approved task MUST be chosen. Simplest is defined precisely: the fewest
moving parts, the fewest new concepts for a resident to learn, the fewest screens and
steps to complete a task, and the smallest amount of code that remains readable months
later.

Rules:

- The simplest sufficient solution MUST be selected, even when a more powerful solution
  is available and technically feasible.
- A step MUST be removed rather than added whenever the same user outcome can be
  achieved without it.
- Configuration MUST be preferred over branching in code, provided the configuration is
  clear to a non-technical administrator and has a sane default.
- New abstraction layers, generic frameworks, plugin points, and extension mechanisms
  MUST NOT be introduced for hypothetical future needs. A second real, approved use case
  is required before a specific implementation is generalized.
- A more complex solution MAY be chosen only when the task records, in writing, why the
  simpler solution is insufficient. That justification is reviewed like any other part of
  the change.
- A configuration option MUST have a default value that works correctly without
  configuration, unless the task explicitly states otherwise.

Compliance evidence:

- The review checklist records the simpler alternative considered and why it was
  rejected, or confirms that no materially simpler alternative existed.
- New configuration flags are traceable to a stated requirement.

Rationale: the users of this product are committee members and residents, not
specialists. Every additional concept has a real cost in training, support calls, and
mistakes, and those costs are paid by people who did not choose them.

### II. No Ghost Tasks (Sin Tareas Fantasma)

Work MUST only be performed against a defined, approved task. No feature, refactor,
cleanup, dependency change, optimization, or structural adjustment may begin without an
explicit task that states the user-visible outcome it must produce.

Rules:

- A task MUST exist, be written in the standard form defined in the workflow section,
  and be approved before implementation starts.
- If a task is not written and approved, it MUST NOT be implemented, however obviously
  beneficial it appears during implementation.
- Work discovered mid-implementation that falls outside the approved scope MUST be
  recorded as a new task request and MUST NOT be silently added to the current work.
- Scope defined in the task is the whole scope. Widening it requires either a new
  approved task or an explicit, recorded scope amendment approved before the extra work
  is done.
- A task MUST NOT be split into undocumented sub-tasks whose combined effect exceeds
  the original task.
- Refactoring and cleanup MUST be raised as their own tasks with their own acceptance
  criteria, even when they are triggered by the implementation of another task.
- Deleting or changing behaviour that is not described in the task is prohibited.

Compliance evidence:

- Each change references the approved task identifier.
- The review confirms that no behaviour changed outside the task's stated scope.

Rationale: work that appears without a task is invisible in planning, unreviewed in
practice, and permanently undocumented. It is the most common source of unreviewable
changes and unexpected cost.

### III. Security First (Seguridad Ante Todo)

Every task MUST be reviewed against the current published revision of the OWASP Top 10
before it is considered complete, and every applicable control MUST be implemented.
Reviewing means identifying the risks the change introduces, recording the applicable
categories, and confirming the controls are in place; it does not mean appending the
reference to the pull request.

Rules:

- Authentication and authorization MUST be enforced on the server for every request.
  Hiding, disabling, or obscuring an interface element is never a security control and
  MUST NOT be relied upon as one.
- Every data access MUST be parameterized. String-concatenated queries and raw,
  unparameterized fragments passed to an object-relational mapper are prohibited.
- All input MUST be validated at the boundary where it enters the system, with
  validation expressed against an explicit schema. All output MUST be encoded for the
  context in which it is rendered.
- Secrets, credentials, tokens, and personal data MUST NOT be written to logs, committed
  to the repository, exposed in client-side code, or returned in responses beyond what
  the feature strictly requires.
- Authorization failures MUST fail closed, MUST return a generic response that reveals
  no information about the existence or ownership of the record, and MUST be logged.
- Privilege changes, role assignments, invitations, financial adjustments, deletions of
  financial records, and configuration changes MUST be written to the audit log with
  the actor, the timestamp, the affected entity, and the before and after values.
- New third-party dependencies MUST be evaluated for known vulnerabilities, license
  compatibility, and maintenance activity before adoption, and their impact on the
  attack surface MUST be recorded.
- Public endpoints, webhooks, file uploads, and exported documents are treated as
  untrusted input and MUST be treated accordingly.
- A security defect found in production MUST be treated as an incident with a
  remediation task, and the fix MUST include a regression test.

Compliance evidence:

- The task record states the OWASP categories that were considered and the controls
  applied.
- Automated security checks (dependency audit, static analysis, secret scanning) run in
  the continuous integration pipeline, and their results are part of the merge gate.
- Authorization behavior is covered by automated tests for privileged operations.

Rationale: the platform holds residents' financial records and personal data. A breach
is not a technical inconvenience for the vendor; it is a real and lasting harm to the
people whose data was exposed, and it threatens the trust on which the product's value
rests.

### IV. Code Quality Rules (Reglas de Código)

Code MUST follow the principles of SOLID, DRY, KISS, and Clean Code, balanced against
Principle I (Simplicity First). When these principles conflict, the simplest design
that still fully satisfies the approved task MUST be chosen, and the trade-off MUST be
recorded in the task or the review.

Rules:

- Each module, class, and function MUST have one clear responsibility, stated in a
  short description at the top of the module.
- Duplicated logic MUST be extracted into a shared unit, but only when the duplication
  is genuine — the same rule applied for the same reason — and not merely
  similar-looking code.
- Names MUST describe intent and MUST be written in English. Single-letter names,
  unexplained abbreviations, and names encoding the implementation rather than the
  intent are prohibited, outside of established domain idioms.
- Functions SHOULD remain short, free of hidden side effects, and explicit about their
  inputs and outputs. A function that performs input validation, business rules, data
  access, and formatting MUST be decomposed.
- Public interfaces MUST be documented with their contract: parameters, return value,
  errors raised, and the rules applied.
- Errors MUST be handled deliberately. Failures MUST NOT be silently swallowed, and
  errors MUST NOT be converted into a successful result with a partial or empty payload.
- Dead code, commented-out code, unused configuration, and unreachable branches MUST NOT
  be committed.
- Automated formatting and linting MUST be configured and MUST pass. Manual
  formatting-only contributions SHOULD be avoided; a formatter MUST be run instead.
- Structural changes that touch more than one module SHOULD be accompanied by a short
  design note explaining the resulting structure and the reason for it.

Compliance evidence:

- Linting and formatting checks pass in the continuous integration pipeline.
- Code review confirms responsibility boundaries and naming.

Rationale: the codebase must be understandable and modifiable by a mixed team of people
and AI agents without shared institutional memory. Clear, purposeful code is cheaper
than clever code, because the cost of cleverness is paid repeatedly by everyone who
reads it later.

### V. Tests Before Code (Pruebas Antes que Código)

Before implementation of any task begins, its test scenarios MUST be defined. The
scenarios are unit, end-to-end, and regression tests, each applied where it is
meaningful and explicitly marked as not applicable where it is not.

Rules:

- The task MUST list the unit test scenarios, the end-to-end scenarios, and the
  regression scenarios, or MUST explicitly state why a category does not apply to the
  task.
- Scenarios MUST be written so that a non-technical person can understand and verify
  them, in the form "Given the resident owes two months, the system shows Moroso".
- The tests MUST be written and observed to fail before the implementation is written.
  A test that has never failed is not evidence that it tests anything.
- Implementation MUST NOT be declared complete while any defined scenario fails.
- Every bug fix MUST add a regression test that demonstrably fails before the fix and
  passes after it.
- The test suite MUST be deterministic. Tests that depend on order, on the current
  date, on network access, or on external services MUST be isolated or replaced with
  controlled substitutes.
- Test data MUST be self-contained and MUST NOT contain real resident data. Any data
  resembling real personal information MUST be synthetic.
- Critical paths MUST be covered by automated end-to-end tests. At minimum these are:
  payment capture and receipt generation, delinquency status calculation, amenity
  reservation, role-based access and tenant isolation, and monthly report generation.
- Manual verification MUST be recorded for flows that cannot be covered automatically,
  stating exactly what was checked and what was observed.

Compliance evidence:

- The task record contains the scenario list, written in plain language.
- The pull request shows the failing test run followed by the passing test run.
- The continuous integration pipeline runs the full suite and blocks the merge on
  failure.

Rationale: the value of this product is trust in accurate financial and status
information. Untested behavior is unverifiable behavior, and an incorrect delinquency
status or receipt undermines the product immediately and visibly.

### VI. Accessibility for Everyone (Siempre Accesible)

Every screen, component, and interaction MUST comply with WCAG 2.1 AA as the minimum
standard, targeting WCAG 2.2 AA where tooling permits. Accessibility is part of the
definition of done, not an enhancement to be scheduled later.

Rules:

- Every interactive element MUST be reachable and operable with the keyboard alone, in
  a logical order, with a visible focus indicator that is not obscured.
- Pages MUST be built with semantic HTML. ARIA MUST NOT be used to repair invalid
  markup, and an element with an ARIA role MUST implement the behaviours that role
  requires.
- Text contrast MUST be at least 4.5:1, and 3:1 for large text. Information MUST NOT be
  conveyed by colour alone; a status such as delinquency MUST be communicated with text
  or an equivalent non-colour signal.
- Every form control MUST have a programmatic label, and validation errors MUST be
  written in plain language, associated with the field, and announced to assistive
  technology.
- Non-decorative images MUST have meaningful alternative text; decorative images MUST
  have empty alternative text. Charts and diagrams MUST have an accessible text
  alternative describing the information they convey.
- Content MUST remain usable at 200 percent zoom and at a viewport width of 320 CSS
  pixels, without horizontal scrolling of the primary content.
- Time limits, animations, and motion MUST be respectable by the user's operating
  system preferences, and auto-updating content MUST be pausable.
- Automated accessibility checks (for example, axe-based scanning) MUST run in the
  continuous integration pipeline for every user interface change.
- Manual verification with keyboard navigation MUST be performed for every new feature
  flow, and a screen reader pass MUST be performed at least once per release cycle.
- Accessibility defects MUST be treated as defects, with the same severity rules as
  functional defects, and MUST NOT be deferred indefinitely.

Compliance evidence:

- The automated accessibility scan passes with no serious or critical violations.
- The task record lists the keyboard path verified and the result.

Rationale: residents of every age, ability, and circumstance depend on this system to
check whether they are up to date on their payments, to file a complaint, and to
participate in the life of their community. An interface that excludes some of them
excludes them from their own home's governance.

### VII. Design Tokens Are the Source of Truth (Tokens CSS)

DESIGN.md is the single source of truth for all visual style. Styles MUST be implemented
using the tokens, components, and patterns defined there. Nothing about the appearance
of the product is decided anywhere else.

Rules:

- Inline styles and ad-hoc style declarations MUST be avoided. Only the tokens defined
  in DESIGN.md may be used to express colour, spacing, typography, radius, elevation,
  and motion.
- Existing tokens and components MUST be reused before anything new is introduced.
- A new token MAY be introduced only when no existing token covers the need, and it
  MUST be added to DESIGN.md in the same task that uses it.
- Colour values, spacing scales, font sizes, and breakpoints MUST NOT be written as
  literal values in component code.
- DESIGN.md MUST be updated in the same task whenever a token, component, or pattern
  changes, and the update MUST be reviewed together with the code.
- A design system deviation MUST be recorded with its reason; silent deviation is
  prohibited.
- The visual exploration of a feature MUST happen in Google Stitch, using the design
  system that is synchronized with this document, so that the screens that are reviewed
  are produced with the same tokens as the product.
- Components MUST expose the states defined in DESIGN.md, including default, hover,
  focus, active, disabled, error, and loading, as applicable.
- Every interactive component MUST define and implement its visible focus state.

Compliance evidence:

- A linting rule or review check confirms that no hard-coded style values were
  introduced.
- DESIGN.md and the code change appear in the same pull request.

Rationale: a consistent visual language across a multi-tenant product is far cheaper to
maintain and far easier to make accessible when colour, contrast, and spacing are
centrally managed rather than decided ad hoc by each contributor.

### VIII. Information Security and Tenant Isolation (Seguridad de Información)

Data MUST be isolated. Every entity MUST be able to reach only the information it is
permitted to reach. A private development MUST NEVER be able to see, infer, count, or
export another private development's data, regardless of role, interface, or request
path.

Rules:

- Every data access MUST be scoped by the current private development, enforced in the
  data access layer and not only in the interface or in a controller.
- Tenant scoping MUST be applied by construction, through a default scope applied to
  every query and entity, so that forgetting it is not possible in normal use.
- Cross-tenant access MUST be impossible by design and MUST be covered by automated
  tests that attempt it and assert failure.
- Authorization MUST be evaluated per operation, not per screen. A user with access to
  a list MUST NOT thereby gain access to a record they are not entitled to view.
- Identifiers that reveal information MUST be opaque where the exposure adds risk, and
  sequential identifiers MUST NOT be used to enumerate other tenants' records.
- Personal data MUST be minimized: only the fields required by the feature MUST be
  collected, stored, returned, and displayed.
- Sensitive personal data MUST be protected in transit and at rest, MUST be excluded
  from general-purpose logs and analytics, and MUST be accessible only to roles that
  require it, with every access auditable.
- Bulk operations, exports, reports, and generated documents MUST apply the same tenant
  and role filtering as individual reads.
- Where roles permit visibility of a private development's identifiers or totals, those
  totals MUST still reflect only the requesting private development.

Compliance evidence:

- Automated tests attempt cross-tenant reads, writes, and exports and assert they are
  rejected.
- A review confirms that every new query path carries tenant scoping.

Rationale: private developments share this platform. If one administration can ever see
another's residents, receipts, or financial totals, the product becomes unusable for
the people who adopt it, and the damage is not repairable by a later release.

### IX. Performance Standards (Performance)

Every delivered solution MUST meet the agreed performance standards on both the front
end and the back end, and compliance MUST be demonstrated by measurement rather than
assumed.

Rules:

- The front end MUST satisfy the performance budgets stated in the Technology and
  Content Constraints section, measured with Lighthouse on a production build under
  simulated mobile throttling.
- Accessibility and best-practice Lighthouse scores are subject to the same budget.
- Back end response times and query behaviour MUST be reviewed for every change that
  touches data access, and no regression against the agreed baseline is acceptable.
- Any query that can grow without bound with the size of the private development MUST
  be reviewed for pagination, indexing, or an equivalent containment measure.
- The application MUST remain usable on mobile connections, because a large share of
  residents access it from phones on cellular data.
- Performance-sensitive work MUST be measured before and after, and both results MUST
  be reported in the task record.
- Unnecessary data transfer is itself a performance and privacy defect: endpoints and
  lists MUST return the fields and records the interface needs, and nothing more.
- Performance budgets MUST NOT be met by degrading correctness, accessibility, or
  security.

Compliance evidence:

- Lighthouse results are attached to the pull request for interface changes.
- Baseline and post-change measurements are recorded for back end changes.

Rationale: a system that feels slow gets abandoned by committees and residents alike,
and the cost of that abandonment is paid by the community rather than by the vendor.

### X. Language and Market (Idioma y Mercado)

The target market is Mexico. The user interface MUST be presented in Spanish (Mexico),
and all code, identifiers, documentation, comments, and internal naming MUST be written
in English.

Rules:

- All user-visible text MUST be in Spanish (Mexico): labels, messages, errors,
  confirmation dialogs, notifications, reports, and printed receipts.
- Terminology MUST be Mexican Spanish as used locally, and MUST NOT be a literal
  translation of an English term when a local expression exists.
- Code, variable names, function names, class names, file names, database objects,
  interface contracts, comments, and commit messages MUST be in English.
- Each domain concept MUST have exactly one English term and one Spanish label, as
  recorded in the vocabulary table, and both sides of the product MUST use them
  consistently.
- Currency MUST be Mexican pesos, stored exactly and displayed with two decimals and an
  explicit currency label.
- Dates, times, and time zones MUST follow Mexican conventions, and the private
  development's configured time zone MUST be used for all stored and displayed moments.
- The interface MUST NOT mix languages within a single view.
- All copy MUST be written for a non-technical reader: plain language, no internal
  jargon, no unexplained abbreviations, and no blame directed at the user.

Compliance evidence:

- Review confirms that interface strings are Spanish and identifiers are English.
- A consistency check confirms that the vocabulary table matches the strings used in
  the product.

Rationale: residents and committees are served in the language they think in, while a
shared English codebase lets human developers and AI agents collaborate without
ambiguity about what a name means.

### XI. Necessary Comments (Comentarios Necesarios)

Code MUST be commented wherever intent is not self-evident, so that any contributor —
human or AI — can understand what a piece of code does, why it exists, and what
breaking it would cost.

Rules:

- Comments MUST explain WHY a decision was made and what constraint forced it, not what
  the code literally does on the next line.
- Critical or complicated functions MUST carry a short description of their inputs,
  outputs, the rules they apply, and their side effects. At minimum, this applies to
  payment calculation, delinquency rules, authorization checks, folio generation,
  report generation, and any migration or data transformation.
- Comments MUST be written in English.
- Business rules and formulas that mirror an official rule, a regulation, or an agreed
  policy MUST cite the source of that rule, so a future reader can verify it.
- Comments MUST NOT narrate obvious code, MUST NOT restate the function name, and MUST
  NOT be used to keep dead code alive.
- Commented-out code MUST be deleted, not kept with a note. Version control is the
  archive.
- Comments MUST be updated when the behavior they describe changes.

Compliance evidence:

- Review confirms that critical paths carry intent-level documentation.
- No commented-out blocks are present in the diff.

Rationale: the project is maintained by a rotating group of contributors and AI agents
who do not share a history. The reasoning that was obvious to the author at the time of
writing is invisible to everyone afterwards unless it was written down.

### XII. Version Control and Branch Strategy (Estrategia de Ramas)

All work MUST travel through a single, documented branching strategy built on GitHub
conventions, so that any contributor — human or AI — can begin, review, and release a
change without asking how, and so that the history of what was released and why is
reconstructable at any time.

Rules:

- The main branch MUST remain releasable at all times and MUST be protected: direct
  pushes are prohibited, and merging MUST require an approved pull request, at least
  one approving review, and a green continuous integration pipeline.
- While the project is maintained by a single contributor, the required count of
  approving reviews MUST be set to zero, because the platform does not permit an
  author to approve their own pull request. The author MUST still perform and record a
  review of the change against every quality gate before merging, and the review record
  MUST state that it was carried out by the author. As soon as a second contributor
  with write access joins the repository, the required count of approving reviews MUST
  be set to one, the setting that requires an approval from someone other than the last
  pusher MUST be enabled, and both changes MUST be made in the same task that adds
  that contributor.
- All work MUST be performed on a branch other than main. The main branch and release
  branches MUST NOT be edited directly, and MUST NOT be reset, force-pushed, or
  rewritten.
- Branch names MUST follow the conventions defined in the Technology and Content
  Constraints section, and MUST carry the identifier of the approved task.
- Branches SHOULD be short-lived. A branch that stays open beyond the current
  development cycle MUST be justified, and MUST be rebased onto main before it is
  merged.
- Every commit MUST be atomic, MUST leave the branch in a working state, and MUST pass
  the automated checks. Commits MUST follow the Conventional Commits format, MUST be
  written in English, and MUST use the imperative mood.
- Commits MUST NOT contain credentials, tokens, environment values, or personal data of
  real residents. Sensitive files MUST be excluded by ignore rules, and the repository
  MUST have secret scanning enabled.
- Every pull request MUST reference the approved task, MUST describe the outcome in
  the plain-language form required by the task standard, and MUST contain a single
  coherent change. A pull request that mixes unrelated work MUST be split.
- Force-pushing a shared branch after a review has begun is prohibited. A contributor
  MAY rebase or update their own branch before requesting review.
- Merged branches MUST be deleted promptly, and local branches MUST be kept in sync
  with the remote.
- Releases MUST be produced from a release branch, MUST be tagged with an annotated
  semantic version tag, and MUST be published with release notes written in English
  that list the tasks they close. Published tags MUST NOT be moved or deleted.
- A hotfix MUST be branched from main, MUST be merged into main and back-merged into
  the next release branch, and MUST follow the same review and verification rules as
  any other change.
- An AI agent MUST work on its own branch, MUST NOT commit to main, MUST NOT force-push
  a shared branch, and MUST name the branch so that the task it serves is identifiable
  from the branch name alone.

Compliance evidence:

- The branch protection configuration for main and release branches is in place and
  the required checks are enforced.
- The pull request shows a linked task, a plain-language description, and a passing
  pipeline before merge.
- Every published release has an annotated version tag and release notes.

Rationale: a predictable branch strategy keeps the main branch stable, keeps changes
reviewable at a sane size, makes a single change revertible, and leaves a traceable
record of what was released and why. In a project where AI agents and people contribute
side by side, an explicit rule for where work lives removes an entire class of
accidents: wrong branch, unprotected push, lost work, and unreconstructable history.

## Product Scope

Calzada App is organized around three operating cores. Every feature belongs to exactly
one core unless the task states otherwise, and the core determines the primary user and
the acceptance scenarios.

### Platform Overview

Calzada App is a multi-tenant web application. Each private development or apartment
building is a tenant with its own configuration, residents, committee, financial
records, and branding. A resident or committee member sees only their own private
development. An administrator may administer one or more private developments, and a
single account may hold several roles.

### Core 1: Administration

Administrators configure and govern the private development or building. This core is
the authority for what exists; the other cores operate within what it defines.

Configuration responsibilities:

- Name, postal code, and address of the private development or building.
- Register streets, for a private development, or floors, for an apartment building.
- Amenities available to residents.
- Charge concepts: quotas, surcharges, and any other amounts collectable from
  residents.
- Expense concepts: the categories in which the committee records spending.
- Committee roles and the permissions attached to them.
- Invitations for users to occupy a committee role.
- The residents' by-laws (reglamento vecinal), which can be uploaded and modified, with
  the version in force and its effective date identifiable.
- Activation or deactivation of the delinquency (morosidad) status.
- Activation or deactivation of expense receipt-capture rules, defining whether a
  receipt or proof of expense is required above a base amount, or always required, or
  never required.
- Folio configuration — the sequential numbering applied to quota receipts, amenity
  rentals, and other receipts — including the starting number and the reset behaviour.
- Receipt configuration: logo, header, sub-header, and footer.
- Whether the committee may create new charge and expense concepts.
- Whether the committee may modify quota values.

Governance rules for this core:

- Configuration changes MUST be effective-dated where they affect financial
  calculations, so that historical records remain explainable.
- The administrator MUST be able to deactivate a delinquency status for a private
  development without deleting the historical delinquency data.
- The administrator MUST be able to revoke a role assignment and to revoke a pending
  invitation.
- The administrator MUST NOT be able to modify financial records already captured by
  the committee; corrections are made through an explicit adjustment that is audited.

### Core 2: Residents' Committee

The committee carries out the day-to-day operation of the private development. It acts
within the limits the administrator configures.

Operational responsibilities:

- Capture quota payments and collections across the configured charge concepts.
- Define the delinquency rules: how many unpaid quotas, or how much overdue amount,
  make a resident delinquent.
- Create and publish surveys.
- Send invitations to residents to join the private development.
- Record expenses across the configured expense concepts, subject to the receipt rules.
- Create, publish, and update progress on projects.
- Manage amenity rentals, including availability and reservations.
- Handle complaints (inconformidades) raised by residents.
- Create and publish announcements.
- Publish monthly reports: the system generates them automatically from the captured
  information, and the committee decides when to publish them, either by a configured
  date or manually.

Governance rules for this core:

- Every action the committee takes MUST fall within the permissions the administrator
  granted. The committee MUST be able to create charge or expense concepts, and to
  modify quota values, only where the administrator has enabled those permissions.
- A delinquency rule change MUST NOT silently rewrite the status of a resident who is
  already delinquent; the recalculation MUST be explicit and its effect MUST be visible.
- The generation of a monthly report MUST NOT depend on a member of the committee
  remembering to run it; publication, not generation, is the discretionary step.
- Publishing a survey, announcement, project update, or monthly report MUST record the
  author and the publication moment.

### Core 3: Resident

Residents use the system to obtain information and to take action on their own matters.

Resident capabilities:

- Consult payment receipts.
- File complaints.
- Consult the monthly report.
- Participate in published surveys.
- Reserve amenities.
- Consult projects and their progress.
- Follow the status of their own complaints.
- Always see their own delinquency status, stated as one of three values: Al día (up to
  date), Pagos pendientes (payments pending), or Moroso (delinquent).

Governance rules for this core:

- The resident's delinquency status MUST be visible without navigating to another
  screen, and MUST always be stated in words and not by colour alone.
- A resident MUST only ever see their own receipts, their own complaints, and the
  private development's published content.
- A resident MUST be able to understand, without assistance, what a receipt is for, what
  period it covers, and how much remains outstanding.

### Roles and the Role Toggle

A single account may hold one or more roles. The canonical English role identifiers and
their resident-facing labels are:

| English role identifier | Spanish (MX) label | Area of access |
| --- | --- | --- |
| administrator | Administrador | Configuration of the private development and its governance |
| committee_administrator | Administrador de comité | Committee administration, within the permissions granted |
| committee_member | Comité | Committee operations: payments, expenses, surveys, projects, amenities |
| resident | Residente | Resident self-service: receipts, complaints, surveys, amenities, reports |

Rules:

- Accounts holding multiple roles MUST be able to move between the corresponding views
  through a role toggle.
- The toggle changes the active view only. It MUST NOT grant, remove, or widen the
  permissions attached to a role.
- The role toggle MUST show which roles the current account holds and which one is
  active.
- Every operation MUST be authorized against the role that owns it, regardless of the
  view currently displayed.
- If the active role is no longer valid — for example because the person was removed
  from the committee — the session MUST fall back to a valid role and MUST NOT leave an
  unusable state.
- Invitations MUST be scoped to one private development and one role, and MUST expire.

### Cross-Cutting Financial Lifecycle

The following flow connects the three cores and MUST behave consistently end to end:

1. The administrator defines charge concepts, quota values, and the folio scheme.
2. The committee captures a payment against a concept for a resident, generating a
   receipt with the configured logo, header, sub-header, and footer, and the correct
   folio.
3. The system recomputes the resident's delinquency status against the committee's
   delinquency rules and the administrator's activation switch.
4. The captured information is aggregated into the monthly report, which the system
   generates automatically and the committee publishes.
5. The resident sees the receipt, the updated status, and the published report.

Any task that touches one of these steps MUST state whether it affects the others.

### Explicitly Out of Scope

The following are not part of the current scope and MUST NOT be implemented without a
formal amendment:

- Processing card or bank payments directly; the platform records payments captured
  elsewhere until such a decision is taken.
- Statutory invoicing, tax withholding, and electronic fiscal invoices (CFDI).
- Native mobile applications; the responsive web application is the target.
- Hardware access-control and gate systems.
- Property sales, rental brokerage, and payment collection for third-party providers.

### Open Questions

These decisions are pending and MUST be resolved by specification, not by assumption
inside a feature task:

- TODO(SCHEDULE_RULES): whether late-payment surcharges — interest rate, grace period,
  and rounding — are configurable per private development or fixed by the platform.
  They MUST be supported as configurable rules and MUST NOT be hard-coded.
- Notification channels for receipts, delinquency, survey publication, and complaints.
- Whether the by-laws document supports versioning, comparison, and resident
  acknowledgement of the version in force.
- Whether amenities support recurring reservations, waitlists, and capacity limits.
- Whether financial data requires export to external accounting software.

## Technology and Content Constraints

### Technology Stack

The stack below is the standard of the project. It was selected in the planning phase of
the first feature and is recorded here by amendment.

| Layer | Choice |
| --- | --- |
| Language | TypeScript 5.9 in strict mode, on Node.js 22 LTS |
| Framework | Next.js 16 with the App Router, React 19, Turbopack as the default bundler |
| Hosting | Vercel, Hobby plan |
| Backend and database | Supabase: PostgreSQL, authentication, file storage, optional edge functions and scheduled jobs |
| Data access | The Supabase client with generated database types, and SQL migrations, without an object-relational mapper |
| User interface | Tailwind CSS v4 with shadcn/ui components owned by the repository |
| Server state | TanStack Query v5, with the first payload hydrated from server components |
| Tables | TanStack Table v8 |
| Forms and validation | react-hook-form with Zod, the same schema in the browser and on the server |
| Dates and money | date-fns with the es-MX locale, and decimal arithmetic, never floating point |
| Testing | Vitest 4 with Testing Library, and Playwright with an automated accessibility scan |
| Lint and format | ESLint 9 and Prettier 3 |
| Continuous integration | GitHub Actions, whose results are required status checks for the protected branches |
| Observability | Structured server-side logging and Sentry |
| Design exploration | Google Stitch through its MCP server, with the design system synchronized with DESIGN.md |

Rules:

- The stack MUST NOT change without an amendment to this constitution.
- The isolation between private developments MUST be enforced by database Row Level
  Security policies, and not only by application code.
- A new dependency MUST be justified in the task, MUST pass the security review, and
  MUST NOT be introduced speculatively.
- The free tiers of the chosen services apply during the first stages. Moving beyond
  them is a decision of the project lead and MUST be recorded in this document.
- The design tokens are defined in DESIGN.md and implemented in the theme file of the
  application; a component MUST NOT define its own visual values.
- The design system held in Google Stitch MUST be synchronized with DESIGN.md. A change
  to one of them MUST be applied to the other in the same task, in both the light and
  the dark theme.

### Architecture and Code Standards

- The architecture MUST keep the three cores separable in the domain model: the rules of
  administration, the rules of the committee, and the rules of the resident MUST NOT be
  interleaved inside a single module.
- Business rules MUST live in the domain layer, and MUST NOT be embedded in interface
  controllers, user interface components, or database queries.
- All queries that touch tenant data MUST go through the tenant-scoped data access
  path described in Principle VIII.
- Money MUST be stored as an exact decimal amount, never as a floating point number.
- Time MUST be stored in a timezone-aware form.
- Configuration MUST be externalised and must be validated at startup, so that an
  invalid configuration fails fast and visibly rather than at first use.
- Third-party integrations MUST be isolated behind an explicit adapter, so that an
  external failure cannot cascade into the core of the product.

### Version Control and Branch Strategy

The project uses a trunk-based model with short-lived topic branches, hosted on GitHub.
The branch model, the naming conventions, and the protection rules below are the
project standard and MUST be applied without reinterpretation.

### Branch model

| Branch | Purpose | Lifetime |
| --- | --- | --- |
| main | Always releasable integration branch | Permanent |
| release/<version> | Stabilisation and preparation of a published release | From branch creation until the release is published |
| feature/<task-id>-<description> | A single feature or change from one approved task | Short: days, not weeks |
| fix/<task-id>-<description> | A defect fix | Short |
| hotfix/<version>-<description> | An urgent production fix | Short, back-merged after release |
| chore/<task-id>-<description> | Maintenance work with no behaviour change | Short |

### Naming conventions

- Branch names MUST be lower case, MUST use hyphens between words, and MUST NOT
  contain spaces.
- A branch MUST carry the identifier of the approved task it serves, so that the
  relationship between the branch and the task is visible without opening the pull
  request.
- Release branches MUST be named release/<major.minor>, and hotfix branches MUST be
  named hotfix/<version>-<description>.
- Examples: feature/TK-014-composite-receipts, fix/TK-023-folio-gap,
  release/1.0, hotfix/1.0.1-folio-reset.

### Branch protection

- The main branch MUST be protected with: required pull request before merging,
  at least one approving review, dismissal of stale approvals on new pushes, required
  status checks, block on force push, and restriction on branch deletion.
- Release branches MUST be protected with the same required checks, with force push
  prohibited and deletion restricted.
- Protection settings MUST be configured in the repository, not merely observed by
  convention, and MUST be verified as part of the release checklist.

### Solo Operation

While the repository is maintained by a single contributor, the following applies. It
MUST NOT be read as a relaxation of the model itself, only of the reviewer
requirement.

- The pull request requirement, the linear history requirement, the prohibition on
  force pushes, the prohibition on branch deletion, and the conversation resolution
  requirement all remain in force.
- The required count of approving reviews MUST be zero, and the setting that requires
  an approval from someone other than the last pusher MUST remain disabled, because the
  platform does not permit an author to approve their own pull request.
- The author MUST perform and record the review described in the code review standard
  against every quality gate, including the additional pass required for financial,
  authorization, and tenant-scoped changes.
- The pull request MUST carry a review record stating that the review was carried out
  by the author against every quality gate, so that the history shows what was actually
  verified.
- The review record MUST state that the review was carried out by the author, so that
  the history is never ambiguous about what happened.
- A pull request MUST NOT be opened and merged in the same session as its
  implementation; the review MUST be a separate, deliberate pass.
- As soon as a second contributor with write access is added to the repository, the
  setting that requires an approval from someone other than the last pusher MUST be
  enabled in the same task, and the code review standard MUST revert to independent
  review.

### Commit conventions

- Commits MUST follow the Conventional Commits format: type, optional scope, subject,
  optional body, optional footer. Examples: feat(receipts): add folio range per
  concept, fix(delinquency): handle partial quota payment, docs(constitution): expand
  principle XII, chore(deps): update validation library.
- Permitted types: feat, fix, docs, style, refactor, perf, test, build, ci, chore,
  revert.
- The subject MUST be written in the imperative mood, in English, in no more than
  seventy-two characters, and MUST NOT end with a period.
- A commit MUST represent one logical change. A commit that mixes a refactor with a
  behaviour change MUST be split.
- Every commit MUST leave the branch in a state that builds and passes the automated
  checks, so that any commit in the history can be reviewed on its own.
- A commit that references a task MUST do so in the body or the footer using the
  task identifier, and MUST use the keyword that closes the task only when the commit
  genuinely completes it.
- Merge commits of unrelated changes and personal working notes MUST NOT be included.

### Pull request policy

- Every pull request MUST reference the approved task and MUST include the
  plain-language description required by the task standard, so that a reviewer without
  technical context can judge the outcome.
- A pull request SHOULD stay small enough to be reviewed properly. A change of several
  hundred lines of substance MUST be split into reviewable pull requests that each
  remain independently verifiable.
- The continuous integration pipeline MUST pass before merging: tests, linting,
  formatting, dependency audit, accessibility scan, and the security review checklist.
- Reviewers MUST be assigned according to the areas affected, and financial,
  authorization, or tenant-scoped changes MUST have the qualified reviewers required by
  the code review standard. While the project is single-contributor, no independent
  reviewer exists, so the author MUST apply the full checklist to these areas and MUST
  record explicitly that no independent review was possible.
- A pull request MUST NOT be merged with unresolved blocking review comments, and the
  author MUST respond to every comment, even if the response is to disagree with a
  documented reason.
- The pull request template MUST prompt for the task reference, the plain-language
  outcome, the test scenarios added, the quality gates verified, and the rollback or
  revert plan.

### Merge and cleanup policy

- Feature and fix branches MUST be merged into main by squash merge, so that the main
  history carries one commit per task and remains readable.
- Release branches MUST be merged into main by merge commit, preserving the
  stabilisation history of the release.
- A merged branch MUST be deleted from the remote immediately after the merge, and
  contributors MUST prune their local branches regularly.
- Work that cannot be merged MUST NOT be left on a stale branch for more than one
  development cycle; it MUST either be merged, rebased and merged, or explicitly
  deferred with a recorded reason.

### Release and tagging policy

- Versions MUST follow semantic versioning: major for incompatible changes, minor for
  backward-compatible features, patch for corrections.
- Every release MUST be produced from a release branch, and MUST be tagged with an
  annotated tag named v<major.minor.patch>.
- Every release MUST be published as a GitHub release with notes written in English
  that state what changed, which tasks were closed, and any migration or breaking
  change a consumer must know about.
- A published tag MUST NOT be moved, retagged, or deleted. A correction is published
  as a new patch version.
- A release MUST be deployed from the tagged commit, so that what is running can always
  be identified exactly.

### Hotfix policy

- A hotfix MUST be branched from main, not from a release branch, and MUST carry the
  identifier of the task that justifies it.
- The hotfix MUST pass the same pipeline and review requirements as any other change.
- The hotfix MUST be merged into main and back-merged into the open release branch, and
  both merges MUST be recorded in the release notes.

### Repository hygiene

- Ignore rules MUST exclude environment files, credentials, generated artefacts, and
  local tool directories, and MUST be reviewed whenever a new tool is introduced.
- Secret scanning and dependency vulnerability scanning MUST be enabled in the
  repository and MUST be treated as blocking checks.
- Binary assets and large files MUST NOT be committed directly; a large file storage
  mechanism MUST be used for them.
- The repository MUST carry a contribution guide, this constitution, and the design
  standards, and each of them MUST be kept consistent with the others.
- Automatic merging and automatic deletion MUST NOT be enabled without a required
  review, and automatic merging MUST NOT bypass the required checks.

### Rules for AI agents

- An agent MUST create or reuse a branch that follows the naming convention and
  carries the task identifier, and MUST confirm the branch before making changes.
- An agent MUST NOT switch the main branch to a state that is not releasable, and MUST
  NOT leave uncommitted changes in a shared working tree that another agent may pick
  up.
- An agent MUST NOT force-push, rebase a shared branch, delete a remote branch, or
  publish a tag or a release without explicit authorisation.
- An agent MUST report the branch it used, the commits it created, and the checks it
  ran, so that the work can be reviewed by a person.
- An agent that changes a specification MUST run `/speckit-specify` on that feature
  before it reports the work as finished, and MUST report the result of the run and
  the date of it.
- An agent that finds an open decision in a specification MUST NOT decide it on its
  own and MUST NOT report the specification as complete; it MUST take the decision to
  the person through `/speckit-clarify`.
- An agent that changes a specification MUST run `/speckit-clarify` on that feature
  after the change, before it reports the work as finished, and MUST report the
  result of that run and its date.

### Application Programming Interface and Data Contracts

- Every endpoint MUST declare its authentication requirement, its authorization rule,
  its validation rules, and its error responses before implementation.
- Error responses MUST follow a single, consistent, documented structure, MUST include a
  stable machine-readable code and a human-readable message in Spanish, and MUST NOT
  leak internal details such as stack traces, queries, or identifiers of other tenants.
- Contracts MUST be versioned, and a breaking change MUST either introduce a new version
  or be accompanied by a migration plan for existing clients.
- Any change to a contract MUST be reflected in its documentation in the same task.
- Paginated and list responses MUST declare their ordering, so that results are stable
  and reproducible.

### OWASP Top 10 Control Mapping

The applicable controls for each published OWASP Top 10 category are as follows. The
controlling revision is the current published revision of the OWASP Top 10.

| Category | Required control in this project |
| --- | --- |
| Broken Access Control | Server-side authorization on every request, per operation; tenant scoping by construction; opaque identifiers; access attempt logging. |
| Cryptographic Failures | Transport encryption, encryption of sensitive stored data, secrets managed outside the repository and outside logs. |
| Injection | Parameterized access everywhere, schema-validated input, encoded output, no dynamic query construction from user input. |
| Insecure Design | Approved task definitions, threat consideration in the task record, no functionality without an approved task. |
| Security Misconfiguration | Validated configuration at startup, environment separation, no debug behaviour in production, minimal exposed surface. |
| Vulnerable and Outdated Components | Dependency vulnerability scanning in the pipeline, review before adoption, defined update cadence. |
| Identification and Authentication Failures | Server-side session and token validation, session expiry and revocation, no shared credentials. |
| Software and Data Integrity Failures | Verified artefacts, protected pipeline, audit trail for privileged operations. |
| Security Logging and Monitoring Failures | Structured audit log for privileged and financial actions, alerting on repeated authorization failures, no secrets in logs. |
| Server-Side Request Forgery | No user-controlled outbound requests; outbound destinations restricted and validated. |

### Accessibility Standard

- The standard is WCAG 2.1 AA, targeting WCAG 2.2 AA.
- Every feature flow MUST pass an automated accessibility scan with no serious or
  critical violations, and MUST be verified manually with keyboard navigation.
- Accessibility requirements are part of the acceptance criteria of the task, not a
  follow-up item.
- Design tokens MUST include sufficient contrast variety, and the contrast of new
  combinations MUST be verified before use.

### Design System and Token Rules

- DESIGN.md defines the tokens, components, and patterns; it is the only authority on
  visual style.
- DESIGN.md MUST document, at minimum, the colour palette with usage and contrast
  notes, the typography scale, the spacing scale, radii, elevation, and the component
  inventory with their states.
- A new token MUST be added to DESIGN.md in the same task that introduces it, and MUST
  be reusable rather than situation-specific.
- Favourites, active states, destructive actions, and delinquency status MUST be
  distinguishable without relying on colour alone.
- Print styles for receipts and reports MUST be defined in DESIGN.md, because receipts
  are printed and filed.

### Performance Standards and Budgets

Front-end budgets, measured with Lighthouse on a production build under simulated
mobile throttling:

| Metric | Budget |
| --- | --- |
| Largest Contentful Paint | 2.5 seconds or less |
| Interaction to Next Paint | 200 milliseconds or less |
| Cumulative Layout Shift | 0.1 or less |
| Total Blocking Time | 200 milliseconds or less |
| Lighthouse Performance | 90 or more |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 90 or more |

Back-end expectations:

- Interactive requests MUST respond within 800 milliseconds at the 95th percentile for
  the common read paths, and within 2 seconds for report generation and exports.
- No query MAY return an unbounded result set.
- Every data-access change MUST be checked against the response baseline, and a
  regression blocks the merge.

These budgets are project standards and MAY be amended by a recorded decision when
measurement justifies it.

### Localization and Formats

- Language of the interface: Spanish (Mexico). Language of the code and internal
  documentation: English.
- Currency: Mexican pesos, two decimals, explicit currency label.
- Dates: day-month-year in Spanish labels, unambiguous numeric format in reports.
- Time zones: the private development's configured time zone for display; timestamps
  stored unambiguously.
- Phone numbers and addresses: stored in a form that allows reformatting for Mexican
  conventions, without assuming a single national layout.
- Receipts and reports MUST be printable and MUST include the private development's
  logo, header, sub-header, and footer as configured.

### Observability and Audit

- The system MUST record who performed each privileged action, when, and on which
  entity.
- Audit records MUST be immutable to application-level users and MUST NOT be editable
  through the interface.
- Audit records MUST NOT contain personal data beyond what is necessary to identify
  the actor and the affected record.
- Operational logs MUST be structured and MUST exclude secrets and personal data.
- Errors MUST be observable with enough context to diagnose a production issue without
  reproducing it locally.

### Domain Vocabulary

Each concept has exactly one English term for the code and one Spanish label for the
interface. Both MUST be used consistently.

| English code term | Spanish (MX) interface label |
| --- | --- |
| Private development / condominium | Privada |
| Apartment building | Edificio departamental |
| Building unit | Unidad |
| Amenity | Amenidad |
| Charge concept | Concepto de cobro |
| Expense concept | Concepto de gasto |
| Quota / maintenance fee | Cuota |
| Surcharge | Recargo |
| Folio | Folio |
| Receipt | Recibo |
| Delinquency status | Estatus de morosidad |
| Up to date | Al día |
| Payments pending | Pagos pendientes |
| Delinquent | Moroso |
| Delinquency rule | Regla de morosidad |
| Residents' committee | Comité de vecinos |
| By-laws | Reglamento vecinal |
| Survey | Encuesta |
| Announcement | Comunicado |
| Complaint | Inconformidad |
| Monthly report | Reporte mensual |
| Project | Proyecto |
| Project progress | Avance de proyecto |
| Amenity rental | Renta de amenidad |
| Invitation | Invitación |
| Role | Rol |
| Private development administrator | Administrador |
| Committee administrator | Administrador de comité |
| Committee member | Comité |
| Resident | Residente |

## Development Workflow and Quality Gates

### How a Task Is Defined

Every task MUST be written so that a non-technical person can understand it. The task
definition is the contract for the work, and it MUST contain, in plain language and
without internal jargon:

1. The user-visible outcome, described as what the person will be able to do that they
   cannot do today.
2. The core the task belongs to and the primary user it serves: administration,
   committee, or resident.
3. The rules the system must apply, written as statements a resident or committee
   member could verify against their own situation.
4. The error cases the user must see, and what the system does in each.
5. The test scenarios for unit, end-to-end, and regression testing, each written as a
   readable situation in the form "Given, when, then".

Technical detail — data tables, endpoints, components, and migrations — MAY be included
as an appendix, but it MUST NOT replace the plain-language description, and the
acceptance criteria MUST be written in the plain-language form.

### The Canonical Flow

The work of the project follows this flow, and no other. Each command is run in the
order shown, and a step MUST NOT begin before the previous one has closed.

The flow is consumed one specification at a time. A specification runs from
`/speckit-specify` to `/speckit-converge`, and the next specification does not begin
until the current one has finished.

| Step | Command | What it does |
| --- | --- | --- |
| 1 | `/speckit-constitution` | Creates the constitution of the project. It is run once per project, and it is run again to amend it. |
| 2 | `/speckit-specify` | Writes the specification of the feature and its quality checklist. It is run once for each specification. |
| 3 | `/speckit-clarify` | Settles the decisions the specification leaves open, writes the answers into it, and confirms that the specification is closed. It runs at least once after the specification is written, and again after every update to it. |
| 4 | `/speckit-plan` | Produces the plan, the research, the data model, the quickstart and the contracts. |
| 5 | `/speckit-checklist` | Produces the checklists that act as unit tests for the requirements, one per domain of the feature. |
| 6 | `/speckit-tasks` | Writes the tasks, in the order they are done, each one with its own scenarios. |
| 7 | `/speckit-analyze` | Checks the specification, the plan and the tasks against each other, and reports what does not line up. |
| 8 | `/speckit-implement` | Implements the tasks, in the order the tasks define. |
| 9 | `/speckit-converge` | Compares what was built against the specification, the plan and the tasks, and appends the work that is still missing. |

Between the analysis and the implementation, the screens of the feature are generated
in Google Stitch from the refined specification, and they are reviewed before any
interface code is written, as the design gate requires.

- The constitution is the only step that is not per specification. It is run once when
  the project starts, and again whenever the rules of the project change.
- One specification is finished before the next one begins. Two specifications MUST NOT
  be worked on at the same time, because the decisions of one would shape the
  assumptions of the other and neither would be verifiable on its own.
- The flow MAY be restarted at any point: a change to the specification returns to
  `/speckit-specify`, as the specification closure gate requires.
- `/speckit-converge` is the step that closes the loop. A feature is not done until
  it reports that nothing remains to be built.
- Every step of the flow MUST leave its result in the repository, so that the next
  step and any reviewer can read it.

### The Clarification Requirement

The clarification is not optional, and it is not a step that is run once and left
behind.

- The specification is written once, and a run of `/speckit-clarify` MUST follow it
  before the specification goes to `/speckit-plan`.
- Every update to a specification MUST be followed by a run of `/speckit-clarify`,
  because an update can open a decision that nobody had noticed, and the clarification
  is what finds it.
- The specification MUST NOT go to `/speckit-plan` while a decision is open.
- A clarification run that finds no open decision is still a valid run, and it is
  recorded like any other.
- The record of the clarification runs is part of the quality checklist of the
  feature.

The specification is written once, and from that moment the clarification is what
confirms it:

```text
/speckit-specify  ->  /speckit-clarify  ->  /speckit-clarify (after each update)
```

- The clarification settles the decisions and, in the same run, confirms that the
  specification holds together. The two duties belong to the same command, because
  the run that finds an open decision is the run that has to fix it.
- Every update to the specification is followed by a clarification run, and the
  specification is not merged until that run reports that no decision is open.
- The clarification MUST NOT decide a question on its own. A question that the
  specification leaves open is taken to the person, and the answer is written into
  the specification.
- The rule for the agents is extended accordingly: an agent that changes a
  specification MUST run the clarification before it reports the work as finished,
  and MUST report the result of the run and its date.

### Order of Work

1. Write the specification of the feature with the `/speckit-specify` command, and
   confirm it against the specification closure gate described below.
2. Define the task and its test scenarios, and obtain approval.
3. Produce the screens of the feature in Google Stitch from the approved specification
   and the approved design system, and review them as described in the design gate.
4. Write the tests and confirm that they fail for the expected reason.
5. Implement the minimum that satisfies the approved task.
6. Make the tests pass, then refactor without changing behaviour.
7. Verify every quality gate listed below.
8. Update DESIGN.md, the documentation, and the constitution if the change affects
   them.

### Specification Closure Gate

No specification is complete until it has been written and then closed. The closure
gate is a requirement of this constitution and applies to every feature.

- Every feature MUST have its specification written with the `/speckit-specify`
  command, and that command MUST be run once for each specification. A specification
  that was written by hand, or that was carried over from another feature, does not
  satisfy this gate.
- From the moment the specification is written, the confirmation that it is closed
  belongs to the clarification command. Every change to an existing specification
  MUST be followed by a run of `/speckit-clarify` against that feature, before the
  change is merged. The run MUST confirm that the specification still holds together:
  that it has no placeholder left over, that no requirement contradicts another, that
  every requirement and every measurable outcome is testable, that nothing promises
  what nothing else delivers, and that the derived artifacts that depend on it — the
  data model, the database contract, the HTTP contract, the quickstart, and the
  screens — say the same thing as the specification.
- The run MUST be recorded. The specification quality checklist of the feature MUST
  state the date of the run, the questions that were answered in it, and the result of
  each item of the checklist.
- A specification change that does not carry the result of a clarification run MUST
  NOT be merged.
- The evidence of the gate is the checklist of the feature and the history of the
  repository, which MUST show the run for every specification change.

### Design Before Implementation

The visual design of a feature MUST be produced and reviewed in Google Stitch before the
interface is programmed.

- The screens MUST be generated in Google Stitch from the refined specification and
  from the approved design system, after the analysis of the specification, the plan
  and the tasks has confirmed that they agree, and before any interface code is
  written.
- The refinement of the specification is what the screens are made from: the
  specification is closed by the clarification before the screens are produced.
- The tasks are written before the screens, so a task MUST NOT depend on the
  identifier of a screen. A task that needs a visual decision states what the screen
  must show, and the screen is the reference of that decision.
- The prompt sent to Stitch MUST state the user, the flow, the content in Mexican
  Spanish, and the tokens that apply, and it MUST follow the template recorded in
  docs/design.
- The generated screens are a design artifact for review. The implementation MUST be
  written in React with the components of the repository and the tokens of DESIGN.md.
- The code exported by Stitch MUST NOT be committed as production code, and MUST NOT be
  treated as an implementation of the task.
- The screens MUST be reviewed against the accessibility rules of principle VI before the
  implementation starts: contrast, visible focus, labels for every field, status never
  by colour alone, and a working order for the keyboard.
- A screen that the review rejects MUST be regenerated, and the reason MUST be recorded
  in the task.
- The design system of the project in Google Stitch MUST be the one that was
  synchronized with DESIGN.md, and the screens MUST be generated against it so that
  every feature is reviewed under the same visual language.
- A change of the design system that is not reflected in DESIGN.md is a defect, in the
  same way that a component that ignores a token is a defect.

### Testing Strategy

| Test level | Scope | Expectation |
| --- | --- | --- |
| Unit | A single rule, function, or component in isolation | Cover all business rules; at least 80 percent branch coverage in business-logic modules |
| Integration | A module against its real dependencies, including the database | Cover every repository and adapter contract |
| End-to-end | A complete user journey through the real application | Cover the critical paths listed in Principle V |
| Accessibility | Every user interface change | Automated scan with no serious or critical violations, plus manual keyboard verification |
| Regression | Every defect fix | A test that failed before the fix and passes after it |
| Performance | Interface and data-access changes | Lighthouse and back-end baselines compared before and after |

- The continuous integration pipeline MUST run the full suite, the linter, the
  formatter check, the dependency audit, and the accessibility scan.
- A failing check MUST block the merge. The only permitted override is a recorded
  decision with an owner and a remediation date.
- Flaky tests MUST be fixed or removed within the same task; they MUST NOT be retried
  into passing.
- Test data MUST be synthetic and MUST NOT contain real resident information.

### Code Review Standard

- Every change MUST be reviewed against the review standard before it is merged. While
  the project is maintained by a single contributor, the author performs this review
  and MUST record the result explicitly against each quality gate, because the platform
  does not count a self-review as an approving review. A self-review MUST NOT be
  skipped, abbreviated, or performed from memory. Once a second contributor with write
  access exists, the review MUST be performed by a person other than the author, and the
  author MUST NOT approve their own pull request.
- Changes that touch payments, delinquency calculation, permissions, tenant scoping,
  or financial reporting MUST receive an additional, qualified review. While the project
  is single-contributor, the author MUST complete this additional review as a second
  explicit pass against the quality gates before merging, separated from the
  implementation session.
- The review MUST cover the definition of done, not only the code. The reviewer
  confirms the task outcome, the security review, the tenant isolation, the
  accessibility, the performance, and the language rules.
- Review comments MUST distinguish blocking issues from suggestions, and blocking
  issues MUST be resolved before merge.
- A reviewer who cannot verify a requirement MUST ask for evidence rather than assume
  it.

### Definition of Done

A task is complete only when all of the following are true, and each MUST be recorded:

- The unit, end-to-end, and regression scenarios defined in the task pass.
- The change was reviewed against the OWASP Top 10, and the applicable controls are in
  place.
- Tenant isolation is respected, and is covered by tests wherever data access changed.
- The interface meets WCAG 2.1 AA, passes the automated accessibility check, and was
  verified with keyboard navigation.
- Only design tokens from DESIGN.md were used, and DESIGN.md was updated if a token was
  added.
- Performance was measured and shows no regression, with Lighthouse run for interface
  changes.
- The interface text is Spanish (Mexico); the code, identifiers, and comments are
  English.
- Critical or complex logic carries comments explaining its intent and impact.
- User documentation and any affected in-product guidance were updated.
- The change was produced on a conforming branch and merged through an approved pull
  request with a passing pipeline, and the commits follow the commit conventions.
- The task record states which quality gates were checked and how.

### Release Management

- Changes are released in coherent, verifiable increments. A release MUST NOT combine
  an unrelated change with a financial correction, because the latter may need to be
  withdrawn on its own.
- A release MUST pass the full pipeline in the target environment before it is
  promoted.
- A release MUST include a record of the changes it carries and the tasks they close.
- Data migrations MUST be reversible or explicitly documented as irreversible, with the
  recovery step written before the migration is applied.
- A defect affecting money, personal data, or tenant isolation is a release blocker
  until it is fixed and verified.

### Non-Compliance Handling

- A deviation from a MUST requirement is a defect and is handled as one, with the same
  severity rules as any other defect.
- A deviation from a SHOULD requirement is acceptable only with a recorded reason.
- A deviation that cannot be corrected in the current release MUST be recorded as a
  debt item with an owner and a target date, and MUST be visible in the task record.
- Repeated deviation from the same requirement indicates that the requirement itself
  needs review, and the concern MUST be raised against this constitution.

## Governance

### Authority

- This constitution supersedes any conflicting practice, convention, instruction, or
  generated output encountered in a task, a conversation, or an automated tool.
- Principles I through XII are non-negotiable. A task that cannot comply MUST be
  rejected, re-specified, or amended through the process in this section.
- The Product Scope section describes what the product does. It does not authorize any
  implementation on its own; implementation always requires an approved task.
- Where a lower-level document conflicts with this constitution, the conflict MUST be
  raised and the task paused until it is settled.

### Responsibility

| Responsibility | Owner |
| --- | --- |
| Keeping this constitution current and accurate | Project lead, with the team |
| Approving tasks and their acceptance criteria | Project lead or delegated approver |
| Verifying compliance during review | Every reviewer |
| Owning the design system and DESIGN.md | Design owner, with the team |
| Owning the security posture and the audit trail | Technical lead |
| Acting as the reviewer of their own change while the project is single-contributor | Project lead |
| Verifying the definition of done before release | Release owner |
| Maintaining branch protection, release branches, and version tags | Release owner, with the technical lead |

### Amendment Procedure

1. Describe the proposed change and its rationale in English, stating which principle
   or section is added, changed, or removed.
2. Update this document, including the version and the amendment date, and record the
   change in the amendment history.
3. If the change affects the workflow or the gates, confirm that the workflow
   documents in the repository remain consistent with it.
4. Announce the amendment before it applies to work in progress, so that in-flight
   tasks can be assessed against the correct version.

### Versioning Policy

The constitution uses MAJOR.MINOR.PATCH:

- MAJOR — a backward-incompatible removal or redefinition of a principle, or a change
  to the governance model that invalidates existing practice.
- MINOR — a new principle or section is added, or an existing one is materially
  expanded with new enforceable requirements.
- PATCH — clarifications, wording fixes, and non-semantic refinements that do not
  change what is required.

### Compliance Review

- Every pull request and review MUST check the change against this constitution, and the
  result of that check MUST be recorded with the review.
- While the project is single-contributor, the author of a change is also its reviewer,
  and the review record MUST state this explicitly, so that no record implies an
  independent review that did not happen.
- The team MUST review the constitution at the start of each project phase, and
  whenever a recurring deviation is observed, and MUST record the outcome.
- The complexity of an implementation MUST be justified in the task when it exceeds the
  simplest sufficient solution.
- Tooling and runtime guidance that supports this constitution, such as DESIGN.md for
  design tokens, is referenced from it and read at execution time.

### Exceptions

- An exception to a MUST requirement requires a written record stating the requirement,
  the reason, the risk, the compensating control, the owner, and the expiry date.
- An exception is valid only for the period stated, and MUST be reviewed at its expiry.
- Exceptions are recorded in the repository and reviewed alongside the code.

### Related Documents

- DESIGN.md — design tokens, components, and visual standards. Approved, and the only
  authority on visual style.
- docs/design — the design workflow: the template for the prompts sent to Stitch, the
  identifiers of the project and of the design systems, and the rules that apply to the
  generated screens.
- docs/workflow.md — the feature workflow: the canonical flow of the project, what a
  closure run of the specification checks, and the artifacts of a feature.
- Architecture decision records — structural decisions and their rationale.
- Interface contracts — the endpoints, events, and data structures published by the
  platform.
- Contribution guide — the day-to-day development practice that this constitution
  governs.

### Amendment History

| Version | Date | Summary of the change |
| --- | --- | --- |
| 1.0.0 | 2026-12-22 | Initial adoption and ratification of the approved constitution: preamble (purpose, applicability, normative language, order of authority, principle index), twelve principles with enforceable rules, compliance evidence, and rationale, product scope covering the three cores, the roles, and the role toggle, technology and content constraints (architecture and code standards, API and data contracts, OWASP Top 10 control mapping, accessibility standard, design system rules, performance budgets, localization formats, observability and audit, domain vocabulary, version control and branch strategy), development workflow and quality gates (task authoring standard, order of work, testing strategy, code review standard, definition of done, release management, non-compliance handling), and governance (authority, responsibility, amendment procedure, versioning policy, compliance review, exceptions, related documents). |
| 1.9.0 | 2026-12-22 | Moved the design gate inside the canonical flow: the screens of a feature are generated in Google Stitch from the refined specification after the analysis of the specification, the plan and the tasks has confirmed that they agree, and before any interface code is written. Because the tasks are written before the screens, a task MUST NOT depend on the identifier of a screen; it states what the screen must show instead. |
| 1.8.0 | 2026-12-22 | Added the rule that the flow is consumed one specification at a time: a specification runs from /speckit-specify to /speckit-converge, and the next specification does not begin until the current one has finished. Two specifications MUST NOT be worked on at the same time, because the decisions of one would shape the assumptions of the other and neither would be verifiable on its own. |
| 1.7.0 | 2026-12-22 | Corrected the model of the specification and the clarification: /speckit-specify is run once for each specification, and from the moment the specification is written the clarification is what confirms it. Every update to a specification is followed by a clarification run, and the specification is not merged until that run reports that no decision is open. The specification closure gate no longer asks for a second run of the specification command; it asks for the clarification run that confirms the specification holds together, with the same checks and the same record in the quality checklist. |
| 1.6.0 | 2026-12-22 | Added the clarification requirement: every run of /speckit-specify MUST be followed by a run of /speckit-clarify before the specification goes to /speckit-plan, and every update to a specification MUST be followed by a clarification run as well, because an update can open a decision that nobody noticed. The specification MUST NOT go to the planning phase while a decision is open, and a clarification run that finds no open decision is still a valid run and is recorded like any other. The clarification and the closure run alternate, and the cycle ends with the closure run that reports no open decision, so that it can never loop forever. The clarification MUST NOT decide a question on its own. |
| 1.5.0 | 2026-12-22 | Added the canonical flow of the project: the constitution, the specification, the clarification, the plan, the checklists, the tasks, the analysis, the implementation, and the convergence, in that order and with no other. The constitution is the only step that is not per feature. A step MUST NOT begin before the previous one has closed, the flow MAY be restarted at any point, and a feature is not done until the convergence reports that nothing remains to be built. |
| 1.4.0 | 2026-12-22 | Added the specification closure gate: every feature MUST have its specification written with the /speckit-specify command, every change to a specification MUST be followed by a run of that command against the same feature before the change is merged, the run MUST be recorded in the specification quality checklist, a specification change without the result of a closure run MUST NOT be merged, and an open decision found by the run MUST be taken through /speckit-clarify. The rules for AI agents were extended so that an agent that changes a specification runs the closure gate and reports its result, and so that it never decides an open specification question on its own. |
| 1.3.0 | 2026-12-22 | Added the design before implementation gate: the screens of a feature are produced and reviewed in Google Stitch from the approved specification and the approved design system before any interface code is written, the exported code is never treated as an implementation, the design system is synchronized with DESIGN.md in both themes, and the design exploration tool is recorded in the technology stack. |
| 1.2.0 | 2026-12-22 | Added the technology stack section, recording the choices selected in the planning phase of the first feature: Next.js 16 on Vercel, Supabase with Row Level Security for the database, Tailwind CSS v4 with shadcn/ui, TanStack Query, Zod with react-hook-form, Vitest with Playwright, and GitHub Actions as the required status checks. DESIGN.md is approved, which resolves the design token question and unblocks interface work. The surcharge rules remain an open question. |
| 1.1.0 | 2026-12-22 | Adapted the review requirement to a single-contributor project: added the solo-operation rule to principle XII, the solo operation subsection to the version control section, and the self-review rules to the code review standard, the responsibility matrix, and the compliance review. The pull request, linear history, force push, deletion, and conversation resolution requirements are unchanged. The reviewer independence rule is reinstated automatically when a second contributor with write access is added. |

Note: the working drafts that preceded ratification (working versions 1.1.0 and 1.2.0
dated 2026-12-22) were consolidated into this document before approval and were never
published as separate versions, and the version numbering was reset to 1.0.0 for the
ratified release. The published 1.1.0 above is the first amendment made after
ratification.
