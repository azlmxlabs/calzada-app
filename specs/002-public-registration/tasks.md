---
description: "Task list for the public registration of private developments"
---

# Tasks: Public Registration of Private Developments

**Input**: Design documents from `/specs/002-public-registration/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface-contract.md, quickstart.md

**Tests**: The tests are included because the constitution asks for them (Principle V,
Tests Before Code) and because the plan states that they are written before the code
and that they fail before it. Every test task comes before the task it proves.

**Design**: Every task that introduces a component of the interface also updates
DESIGN.md and synchronizes the design system of Stitch, in the same task, because the
constitution requires the change of the design system and the change of the code to
travel together (Principle VII).

**Organization**: The tasks are grouped by user story, so that each story can be
implemented, tested and delivered on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: The platform of the data, its client and its configuration.

- [x] T001 Add `@supabase/supabase-js` and `@supabase/ssr` as dependencies and the command line of Supabase as a development dependency in package.json
- [x] T002 [P] Create the configuration of the project of Supabase in supabase/config.jsonc, with the schema `app` exposed and the major version of the database
- [x] T003 [P] Create the folder of the migrations in supabase/migrations/ and the script `db:migrate:linked` in package.json that applies them in order to the hosted project
- [x] T004 [P] Add the variables of the platform, of the email, of the cipher and of the schedule in .env.example
- [x] T005 [P] Extend the validation of the configuration of the application in lib/config.ts with the new variables, so that the application fails at startup when one is missing
- [ ] T006 [P] Link the hosted project of Supabase of the company (`gbpxfxmptxmmvlhkkjcp`) with `supabase link --project-ref`, and set its authentication options in supabase/config.jsonc

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The database, the isolation, the validation, the identity and the limits.
No story can begin until this phase is complete.

### Tests for the foundation ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T007 [P] Write the failing unit test of the validation of the fields in tests/unit/registration/validation.test.ts
- [x] T008 [P] Write the failing unit test of the generation and the verification of the code in tests/unit/registration/code.test.ts
- [x] T009 [P] Write the failing unit test of the protection of the password in tests/unit/registration/password-cipher.test.ts
- [x] T010 [P] Write the failing unit test of the provider of the email and of its templates in tests/unit/registration/email.test.ts
- [x] T011 [P] Write the failing unit test of the counting of the attempts in tests/unit/registration/rate-limit.test.ts
- [x] T012 [P] Write the failing unit test of the audit trail, with the actor, the moment, the entity and the values, in tests/unit/registration/audit.test.ts
- [x] T013 [P] Write the failing unit test of the copy of the registration in Mexican Spanish in tests/unit/registration/language.test.ts

### Implementation of the foundation

- [x] T014 Implement the schema of the validation shared by the form and the server in lib/validation/registration.ts, with the rules of data-model.md for `private_development.name` (not empty, at most 120 characters), `private_development.kind` (`private_development` | `apartment_building`), `private_development.postal_code` (five digits), `person.name` (not empty, at most 120 characters), `person.email_normalized` (trimmed, lower case) and the password (at least 8 characters, with one letter, one number and one symbol)
- [x] T015 Implement the generation and the verification of the code in lib/auth/code.ts, with the six digits, the expiry of fifteen minutes and the constant-time comparison
- [x] T016 Implement the protection and the unprotection of the password in lib/auth/password-cipher.ts, with the key of the environment, so that `registration.password_ciphertext` never holds a readable password
- [x] T017 Implement the interface of the provider of the email and the fake of the tests in lib/email/provider.ts, behind the interface of the contract
- [x] T018 Implement the subject and the body of the confirmation in lib/email/templates.ts, in Mexican Spanish, with the name of the private development and the expiry of the code
- [x] T019 Implement the client of the request, with the token of the session, in lib/db/client.ts
- [x] T020 Implement the client with the key of service, which stays in the server, in lib/db/service.ts
- [x] T021 [P] Generate the types of the schema in lib/db/database.types.ts with `supabase gen types typescript`, so that the client is typed with the schema
- [x] T022 Implement the resolver of the tenant of the session in lib/db/tenant.ts, reading `session.private_development_id` and `session.person_id`
- [x] T023 Implement the writing of the audit log in lib/db/audit.ts, with the fields of data-model.md `audit_log_entry.actor_person_id`, `audit_log_entry.action`, `audit_log_entry.entity_type`, `audit_log_entry.entity_id`, `audit_log_entry.occurred_at`, `audit_log_entry.before` and `audit_log_entry.after`, and never with the password, the code or the token
- [x] T024 [P] Write the migration that creates the schema `app`, the role `calzada_app` without `bypassrls` and its grants in supabase/migrations/0001_schema_and_role.sql
- [x] T025 [P] Write the migration that creates the seven tables in supabase/migrations/0002_tables.sql, with the columns and their rules of data-model.md: `private_development.name`, `private_development.kind`, `private_development.postal_code`, `private_development.state`, `private_development.created_by`, `private_development.created_at`, `person.id`, `person.name`, `person.email`, `person.email_normalized`, `person.identity_confirmed_at`, `person.created_at`, `role_assignment.person_id`, `role_assignment.private_development_id`, `role_assignment.role_key`, `role_assignment.assigned_at`, `role_assignment.assigned_by`, `role_assignment.revoked_at`, `session.person_id`, `session.private_development_id`, `session.supabase_session_id`, `session.created_at`, `session.last_seen_at`, `session.expires_at`, `session.revoked_at`, `session.ip_hash`, `session.user_agent`, `registration.private_development_name`, `registration.private_development_kind`, `registration.postal_code`, `registration.person_name`, `registration.email`, `registration.email_hash`, `registration.code_hash`, `registration.code_expires_at`, `registration.attempts`, `registration.origin_hash`, `registration.created_at`, `registration.expires_at`, `registration.password_ciphertext`, `rate_limit_counter.key`, `rate_limit_counter.window_start`, `rate_limit_counter.count`, `audit_log_entry.actor_person_id`, `audit_log_entry.action`, `audit_log_entry.entity_type`, `audit_log_entry.entity_id`, `audit_log_entry.occurred_at`, `audit_log_entry.before` and `audit_log_entry.after`
- [x] T026 [P] Write the migration that turns on the isolation, forces it and writes the policies of every table in supabase/migrations/0003_rls_policies.sql, with `auth.uid()` for the person and with the function of the tenant for the home
- [x] T027 [P] Write the migration that creates the function of the confirmation and the function of the tenant in supabase/migrations/0004_functions.sql, with the lock of the pending attempt and with an owner that cannot bypass the isolation
- [x] T028 Implement the creation of the account in Supabase Auth at the confirmation in lib/auth/account.ts, with the administrative interface, from the server only
- [x] T029 Implement the creation, the renewal and the revocation of the session in lib/auth/session.ts, with the cookie of the platform and the row of data-model.md `session.person_id`, `session.private_development_id`, `session.supabase_session_id`, `session.expires_at`, `session.revoked_at`, `session.ip_hash` and `session.user_agent`
- [x] T030 Implement the counting of the attempts in lib/auth/rate-limit.ts, with one atomic statement over the fields of data-model.md `rate_limit_counter.key`, `rate_limit_counter.window_start` and `rate_limit_counter.count`
- [ ] T031 Apply the migrations to the hosted project with `npm run db:migrate:linked` and confirm that a query without the token of a session returns no row of a private development

**Checkpoint**: The database, the isolation and the validation are ready — the stories can begin.

---

## Phase 3: User Story 1 - Register a private development and become its first administrator (Priority: P1) 🎯 MVP

**Goal**: A person states their private development, their name, their email and a
password, confirms the code that arrives, and the private development is created with
them as its first administrator.

**Independent Test**: Register one private development from a browser that has never
used the product, confirm the code, and confirm that the person ends with a private
development and with the administrator role on it.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T032 [P] [US1] Write the failing end-to-end journey of the registration in tests/e2e/registration.spec.ts
- [x] T033 [P] [US1] Write the failing unit test of the action of the submission in tests/unit/registration/submit-registration.test.ts
- [x] T034 [P] [US1] Write the failing unit test of the action of the confirmation in tests/unit/registration/confirm-registration.test.ts
- [x] T035 [P] [US1] Write the failing unit test that the page loads no script of a third party and that no session cookie is set before the sign-in in tests/unit/registration/no-third-party.test.ts
- [ ] T036 [P] [US1] Write the failing end-to-end test of the isolation between two private developments, in which the token of one does not return the rows of the other, in tests/e2e/registration-isolation.spec.ts

### Implementation for User Story 1

- [x] T037 [P] [US1] Create the words of the registration in features/registration/content.ts, with the meta, the introduction and the fields
- [x] T038 [P] [US1] Create the primitive of the input in components/ui/input.tsx, and update DESIGN.md with the component and its states and synchronize the design system of Stitch in both themes in the same task
- [x] T039 [P] [US1] Create the primitive of the label in components/ui/label.tsx, and update DESIGN.md with the component and its states and synchronize the design system of Stitch in both themes in the same task
- [x] T040 [P] [US1] Create the primitive of the checkbox in components/ui/checkbox.tsx, and update DESIGN.md with the component and its states and synchronize the design system of Stitch in both themes in the same task
- [x] T041 [US1] Create the field of the form, with its label, its help and its error, in features/registration/form/field.tsx
- [x] T042 [US1] Create the form with react-hook-form and Zod in features/registration/form/registration-form.tsx, with the six fields of `private_development.name`, `private_development.kind`, `private_development.postal_code`, `person.name`, `person.email` and the password
- [x] T043 [US1] Create the introduction that says the person will register their private development and become its first administrator in features/registration/sections/registration-intro.tsx
- [x] T044 [US1] Implement the action of the form in features/registration/actions/submit-registration.ts, in the order of the contract, with the limits, the validation, the pending attempt and the sending of the code
- [x] T045 [US1] Implement the action of the confirmation in features/registration/actions/confirm-registration.ts, with the creation of the account, the call of the function of the confirmation and the cookie of the session
- [x] T046 [US1] Create the route of the form in app/(public)/registro/page.tsx
- [x] T047 [US1] Create the route of the confirmation in app/(public)/registro/confirmar/page.tsx, with the field of the six digits and the button to return to the home
- [x] T048 [US1] Show the message that the private development was created and that the person is its first administrator in app/(public)/registro/confirmar/page.tsx
- [x] T049 [US1] Point the action of the landing page that registers a private development to `/registro`, and leave the action that signs in leading nowhere, in features/landing/actions/action-button.tsx and features/landing/sections/hero-section.tsx
- [x] T050 [US1] Read the address of the attempt from the signed cookie in the actions of the registration, in features/registration/actions/submit-registration.ts, features/registration/actions/confirm-registration.ts and lib/auth/session.ts, so that the address has a single source of truth and it never travels in the address of the page

**Checkpoint**: User Story 1 works on its own — the product acquires a private development.

---

## Phase 4: User Story 2 - Be told what happens to the information they give (Priority: P1)

**Goal**: The page says what it collects, why it needs it and who sees it, and the
person accepts it before the registration continues.

**Independent Test**: Show the page to a person and ask them to say, in their own
words, what will happen to the information they are about to give.

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T051 [P] [US2] Write the failing unit test of the acceptance of the notice in tests/unit/registration/privacy-notice.test.ts
- [x] T052 [P] [US2] Write the failing end-to-end scenario of the dialog of the complete notice in tests/e2e/registration.spec.ts

### Implementation for User Story 2

- [x] T053 [P] [US2] Create the primitive of the dialog in components/ui/dialog.tsx, and update DESIGN.md with the component and its states and synchronize the design system of Stitch in both themes in the same task
- [x] T054 [US2] Add the brief notice, the complete notice (provisional, marked as such) and the label of the acceptance in features/registration/content.ts
- [x] T055 [US2] Create the brief notice, the checkbox of acceptance and the dialog of the complete notice in features/registration/sections/privacy-notice.tsx
- [x] T056 [US2] Refuse the submission when the notice was not accepted and say what the person has to do in features/registration/actions/submit-registration.ts
- [x] T057 [US2] Return the focus to the element that opened the dialog and keep the values of the form in features/registration/sections/privacy-notice.tsx

**Checkpoint**: User Stories 1 and 2 work on their own — the person knows what happens to their data.

---

## Phase 5: User Story 3 - Come back to the registration when something did not work (Priority: P2)

**Goal**: Nothing stays half-created, the person can ask for a new code and can start
again without being blocked by their own attempt.

**Independent Test**: Interrupt a registration in its different steps and confirm that
the product is in a state a person can return to.

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T058 [P] [US3] Write the failing unit test of the action that sends the code again in tests/unit/registration/resend-code.test.ts
- [x] T059 [P] [US3] Write the failing unit test of the expiry of the attempt and of the code in tests/unit/registration/expiry.test.ts

### Implementation for User Story 3

- [x] T060 [US3] Implement the action that sends the code again and invalidates the previous one in features/registration/actions/resend-code.ts, answering the same way whether the email exists or not
- [x] T061 [US3] Show the message of the expired code and the way to ask for a new one in app/(public)/registro/confirmar/page.tsx
- [x] T062 [US3] Show the message of the limit of attempts, without saying whether the email exists, in features/registration/content.ts and in features/registration/form/registration-form.tsx
- [x] T063 [US3] Remember the address of the attempt in a signed cookie, so that the confirmation screen can send the code again, in features/registration/actions/submit-registration.ts and in lib/auth/session.ts
- [x] T064 [US3] Delete the account when the write of the private development fails, so that nothing is left behind, in features/registration/actions/confirm-registration.ts
- [x] T065 [US3] Create the scheduled route that purges the expired attempts and the windows of the counters in app/api/cron/purge-registrations/route.ts
- [x] T066 [US3] Schedule the daily job of the purge in vercel.json
- [x] T067 [US3] Answer with a message that reveals nothing when the cookie of the attempt is missing or expired, and offer the way to return to the form, in features/registration/actions/resend-code.ts and app/(public)/registro/confirmar/page.tsx

**Checkpoint**: User Stories 1, 2 and 3 work on their own — an interrupted registration is recoverable.

---

## Phase 6: User Story 4 - Register from a phone, with the keyboard alone and in both themes (Priority: P2)

**Goal**: The registration is complete on a phone, at 200 percent zoom, in the dark
theme and with the keyboard alone.

**Independent Test**: Complete a registration on a phone, at 200 percent zoom, with the
keyboard alone and in both themes.

### Tests for User Story 4 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T068 [P] [US4] Write the failing accessibility scan of the registration in tests/e2e/accessibility.spec.ts, in both themes and with zero serious and zero critical violations
- [x] T069 [P] [US4] Write the failing end-to-end journey with the keyboard alone in tests/e2e/registration-keyboard.spec.ts

### Implementation for User Story 4

- [x] T070 [US4] Make the form and the confirmation usable at 320 pixels wide and at 200 percent zoom, without sideways scrolling, in features/registration/form/registration-form.tsx and features/registration/sections/privacy-notice.tsx
- [x] T071 [US4] Offer both themes following the preference of the system and with the tokens of the design system, in app/layout.tsx and styles/globals.css
- [x] T072 [US4] Make every interactive element reachable with the keyboard and with a visible focus, in components/ui/input.tsx, components/ui/checkbox.tsx and components/ui/dialog.tsx

**Checkpoint**: All four stories work on their own.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: What improves the feature as a whole.

- [ ] T073 [P] Write the record of the review in docs/reviews/002-public-registration-review.md, with the numbers of the checks and the categories of the OWASP Top 10 that apply and the control of each one
- [ ] T074 [P] Update .env.example and the deployment notes in docs/ with the variables of the feature
- [ ] T075 Run the audit of the dependencies, the linter, the formatter, the types and the unit tests, and fix what they report
- [ ] T076 Measure the performance on the build of production with the gate of Lighthouse and fix what leaves its budget
- [ ] T077 Publish the feature in Vercel with the variables of the environment of the project of Supabase
- [ ] T078 [P] Write the failing test that the registration creates no record outside the seven tables and that the page asks for no payment, in tests/unit/registration/scope.test.ts
- [ ] T079 Measure the three outcomes of usability of the person —the three minutes, the understanding of the role of the first administrator and the understanding of the notice— and write them in the record of the review, in docs/reviews/002-public-registration-review.md. This measurement is deferred to the end of the project, like the measurement of the screen reader and of the ten people of the feature 001

**Checkpoint**: The feature is complete, measured and published.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on the Setup completion — BLOCKS all the stories
- **User Stories (Phase 3+)**: All depend on the completion of the Foundational phase
  - The stories can then proceed in parallel, or in order of priority (US1 → US2 → US3 → US4)
- **Polish (Final Phase)**: Depends on all the desired stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after the Foundational phase — no dependency on another story
- **User Story 2 (P1)**: Can start after the Foundational phase — it reuses the form of US1 but works on its own
- **User Story 3 (P2)**: Can start after the Foundational phase — it reuses the actions of US1 but works on its own
- **User Story 4 (P2)**: Can start after the Foundational phase — it needs the pages of US1 and US2 to exist

### Within Each User Story

- The tests are written and FAIL before the implementation
- The validation and the content before the components
- The components before the actions
- The actions before the routes
- The story is complete before the next priority

### Parallel Opportunities

- All the Setup tasks marked [P] can run in parallel
- All the Foundational tasks marked [P] can run in parallel (inside Phase 2)
- The migrations of Phase 2 are written in parallel, but applied in order
- Once the Foundational phase is complete, the stories can start in parallel
- All the tests of a story marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all the tests of User Story 1 together:
Task: "Write the failing end-to-end journey of the registration in tests/e2e/registration.spec.ts"
Task: "Write the failing unit test of the action of the submission in tests/unit/registration/submit-registration.test.ts"
Task: "Write the failing end-to-end test of the isolation between two private developments in tests/e2e/registration-isolation.spec.ts"

# Launch the primitives and the words of the page together:
Task: "Create the primitive of the input in components/ui/input.tsx"
Task: "Create the primitive of the label in components/ui/label.tsx"
Task: "Create the primitive of the checkbox in components/ui/checkbox.tsx"
Task: "Create the words of the registration in features/registration/content.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete the Setup phase
2. Complete the Foundational phase (CRITICAL — it blocks every story)
3. Complete the User Story 1
4. **STOP and VALIDATE**: Test User Story 1 on its own
5. Deploy or show it if it is ready

### Incremental Delivery

1. Complete Setup + Foundational → the foundation is ready
2. Add User Story 1 → test it on its own → deploy
3. Add User Story 2 → test it on its own → deploy
4. Add User Story 3 → test it on its own → deploy
5. Add User Story 4 → test it on its own → deploy
6. Each story adds value without breaking the previous ones

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps the task to a specific user story for the traceability
- Each user story must be completable and testable on its own
- Verify that the tests fail before implementing
- The tests of the end-to-end journey need the hosted project of Supabase and the fake
  provider of the email, so that the journey is verified without a secret
- Commit after each task or group of related tasks
- Stop at any checkpoint to validate the story on its own
- Avoid: vague tasks, conflicts on the same file, and dependencies between stories
  that break their independence

## New task requests from the review of the checklists (2026-12-22)

The review of the requirements quality of the checklists of the feature answered 101
of the 120 criteria of the four reviewed lists with the artifacts that are already
written, and it left 19 criteria open, because no artifact of the specification
answers them today. They are recorded here as tasks, because the constitution asks
the work that is discovered mid-implementation to be recorded instead of being added
silently to the work in progress.

The tasks that change the specification (T081, T083, T084, T085, T086 and T087) are
settled in a run of `/speckit-clarify` before the specification changes: the author
answers the open questions, and the specification is not changed until the run
reports that no decision is open.

- [x] T080 Define the origin of the attempt in spec.md, data-model.md and the contract: which address is measured, how it is read behind the proxies of the hosting and how it is normalized before it is hashed
- [x] T081 Settle the contradiction between FR-007 and FR-021 and the edge case of the email in use: no answer of the registration may reveal whether the email exists, so the `email_in_use` path answers the same as the generic one, and spec.md, the contract and quickstart.md are corrected
- [x] T082 Write the threat model of the feature in plan.md: the assets, the actors, the threats and the control of each one
- [x] T083 Add to the specification the requirement of an answer that takes the same time whether the email exists or not, so that the registration cannot be enumerated by its latency
- [x] T084 Add to the specification the limit of the accounts confirmed by one origin in a long window, or declare it out of scope with the reason
- [x] T085 Add to the specification the scope of a stolen session token: what the holder of the token can do, what the revocation is for and whether the session is bound to the device
- [x] T086 Specify the case of two registrations at the same time with the same email: which one wins, what the loser sees and that the account of the loser is deleted
- [x] T087 Write the literal text of every error of the registration in the content module and reference it from the contract, so that the code of the error and the message the person reads are the same thing
- [x] T088 Declare the error the confirmation answers when the write of the private development fails, and add it to the list of errors of the contract
- [x] T089 Declare that the tenant of the session cannot be null, and what the policies answer for a session without a home
- [x] T090 Declare that the scheduled route is idempotent: a second call of the same day deletes nothing and answers the same shape
- [x] T091 Declare the attributes of the two cookies: the signed cookie of the attempt and the cookie of the session, with their scope, their duration and their protection
- [x] T092 Declare the limit of the body of every action of the server and the error it answers
- [x] T093 Version the interface contract and fix the strategy of versioning of the actions
- [x] T094 Gather the three expirations of the feature in one place of data-model.md, with the source of truth of each duration
- [x] T095 Fix the visual hierarchy of the registration with measurable criteria, and write them in the requirements
- [x] T096 State the limit of the name of the private development before the person writes it, and set it in the field
- [x] T097 Declare the attribute of autocompletion of every field and that the form keeps the values the browser fills in
- [x] T098 Declare the behavior of the registration without JavaScript: the submission works, or the page says plainly that the browser needs JavaScript

### Notes on the tasks of the fourth user story (2026-12-23)

- The scan of the accessibility now covers the registration in both themes, and the
  registration does not report a single violation of the scan, not even a minor
  one.
- The error of a field travels with the field: the control carries the identifier
  of the message with `aria-describedby`, so that the technology that assists the
  person reads the message with the field and not apart from it.
- The form and the confirmation fit in 320 pixels and at 200 percent zoom without
  scrolling sideways, and every field is reachable with the keyboard alone, with a
  visible focus and in the order it appears on the screen.
- The two themes were already offered by the layout and by the theme file of the
  application, and the registration follows the preference of the operating system
  when the visitor has not chosen a theme.

### Notes on the tasks of the third user story (2026-12-23)

- The action that sends the code again lives in
  `features/registration/actions/resend-code.ts` and it answers the same way
  whether the address belongs to a person of the platform or not: the only thing
  its answer says is whether there is a pending attempt for the browser that
  asks, and that attempt only exists when the browser itself started the
  registration.
- The new code invalidates the previous one: the pending attempt that held the
  old code is deleted before the new one is written, so that the old code stops
  working the moment the new code is sent (FR-008).
- The expiration of the attempt lives with the expiration of the code, in
  `lib/auth/code.ts`: fifteen minutes for the code and twenty-four hours for the
  attempt.
- The purge is `lib/auth/purge.ts` with the route
  `app/api/cron/purge-registrations/route.ts`, which answers to GET and to POST
  with the secret of the schedule and deletes the attempts that expired and the
  windows of the counters that are older than seven days.
- The route is scheduled every day in `vercel.json` at 03:00 UTC.

### Notes on the tasks completed (2026-12-23)

- The journey of the registration (T032) and the isolation between two private
  developments (T036) stay open: both need the hosted project of Supabase, and the
  project is not linked yet (T006).
- The four primitives of the registration (T038, T039, T040 and T053) and the
  DESIGN.md that describes them travel together in the same change. The DESIGN.md
  was also uploaded to the Stitch project, so the design of the project is the
  document of the repository. The two themes of Stitch, the clear one
  (assets/9754296032740939370) and the dark one (assets/9882918080460834351),
  were updated with the same tokens and the same name.
- The dialog opens with the native element when the browser knows it and with the
  attribute of the opening when it does not, so that the notice of privacy is never
  a dead element in an environment that does not know the dialog.
- The form and the server share one schema, and the acceptance of the notice of
  privacy is a boolean that the schema refines, so that the form and the server
  cannot drift apart.

### Notes on the tasks that were completed

- T021 was written by hand from the migrations, because the project of the company was not linked yet. It must be regenerated with `npm run db:types:linked` now that the project is linked, and the file must not drift from the migrations.
- T099 to T102 come from the review of the checklist of Supabase, and they are settled in the same run of `/speckit-clarify` as the tasks above.
- [x] T099 Declare the ownership of the function of the confirmation and the reason why the isolation does not depend on it: either the function is owned by a role that cannot bypass the policies, or the grants of the key of service are the ones that keep the isolation, and the contract says which of the two it is
- [x] T100 Add to the specification the acceptance scenario of a session whose role was revoked, and the behavior of the tenant when it happens: the home is not returned and the session is closed
- [ ] T101 Add to the specification the behavior of the journey when the database or the identity service of the platform is not available: the message in Mexican Spanish, no partial record, a safe retry and the code of the error
- [ ] T102 Address the cost of the platform and the limits of the free plan, and what the feature does when they are reached
- [x] T103 Read the origin of the request in lib/auth/rate-limit.ts, normalize it and hash it, and raise the limit of the origin to twenty attempts by hour, as the decision of the author settled it
- [ ] T104 Set the life of the token of access of the platform to fifteen minutes and the rotation of the token of refresh in the dashboard of the project (Authentication → Sessions), and the same in supabase/config.jsonc
- [ ] T105 Compare the fingerprint of the device with the last use of the session, and ask the person to authenticate again when it changes, without closing the session
- [x] T106 Count the accounts confirmed by one origin in the counter of the database, with a window of a week, and refuse the registration that passes the limit

