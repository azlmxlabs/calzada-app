---
description: "Task list for the public registration of private developments"
---

# Tasks: Public Registration of Private Developments

**Input**: Design documents from `/specs/002-public-registration/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface-contract.md, quickstart.md

**Tests**: The tests are included because the constitution asks for them (Principle V,
Tests Before Code) and because the plan states that they are written before the code
and that they fail before it. Every test task comes before the task it proves.

**Organization**: The tasks are grouped by user story, so that each story can be
implemented, tested and delivered on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: The platform of the data, its client and its configuration.

- [ ] T001 Add `@supabase/supabase-js` and `@supabase/ssr` as dependencies and the command line of Supabase as a development dependency in package.json
- [ ] T002 [P] Create the configuration of the local stack of Supabase in supabase/config.toml
- [ ] T003 [P] Create the folder of the migrations in supabase/migrations/ and the script `db:migrate` in package.json that applies them in order to the local stack
- [ ] T004 [P] Add the variables of the platform, of the email, of the cipher and of the schedule in .env.example
- [ ] T005 [P] Extend the validation of the configuration of the application in lib/config.ts with the new variables, so that the application fails at startup when one is missing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The database, the isolation, the validation, the identity and the limits.
No story can begin until this phase is complete.

- [ ] T006 [P] Write the failing unit test of the validation of the fields in tests/unit/registration/validation.test.ts
- [ ] T007 [P] Write the failing unit test of the generation and the verification of the code in tests/unit/registration/code.test.ts
- [ ] T008 [P] Write the failing unit test of the protection of the password in tests/unit/registration/password-cipher.test.ts
- [ ] T009 [P] Write the failing unit test of the provider of the email and of its templates in tests/unit/registration/email.test.ts
- [ ] T010 [P] Write the failing unit test of the counting of the attempts in tests/unit/registration/rate-limit.test.ts
- [ ] T011 Implement the schema of the validation shared by the form and the server in lib/validation/registration.ts, with the rules of data-model.md for `private_development.name` (not empty, at most 120 characters), `private_development.kind` (`private_development` | `apartment_building`), `private_development.postal_code` (five digits), `person.name` (not empty, at most 120 characters), `person.email_normalized` (trimmed, lower case) and the password (at least 8 characters, with one letter, one number and one symbol)
- [ ] T012 Implement the generation and the verification of the code in lib/auth/code.ts, with the six digits, the expiry of fifteen minutes and the constant-time comparison of `registration.code_hash`
- [ ] T013 Implement the protection and the unprotection of the password in lib/auth/password-cipher.ts, with the key of the environment, so that `registration.password_ciphertext` never holds a readable password
- [ ] T014 Implement the interface of the provider of the email and the fake of the tests in lib/email/provider.ts, behind the interface of the contract
- [ ] T015 Implement the subject and the body of the confirmation in lib/email/templates.ts, in Mexican Spanish, with the name of the private development and the expiry of the code
- [ ] T016 Implement the client of the request, with the token of the session, in lib/db/client.ts
- [ ] T017 Implement the client with the key of service, which stays in the server, in lib/db/service.ts
- [ ] T018 [P] Generate the types of the schema in lib/db/database.types.ts with `supabase gen types typescript`, so that the client is typed with the schema
- [ ] T019 Implement the resolver of the tenant of the session in lib/db/tenant.ts, with the row of `session.private_development_id`
- [ ] T020 Implement the writing of the audit log in lib/db/audit.ts, with the actor, the moment, the entity and the values, and never with the password, the code or the token
- [ ] T021 [P] Write the migration that creates the schema `app`, the role `calzada_app` without `bypassrls` and its grants in supabase/migrations/0001_schema_and_role.sql
- [ ] T022 [P] Write the migration that creates the seven tables with their columns and their rules in supabase/migrations/0002_tables.sql, among them `private_development.name`, `private_development.kind`, `private_development.postal_code`, `person.id` (the identifier of the account of the platform), `person.email_normalized`, `role_assignment.role_key` (`administrator`), `role_assignment.revoked_at`, `session.supabase_session_id`, `session.expires_at` (thirty days), `session.ip_hash`, `session.user_agent`, `registration.email_hash`, `registration.code_hash`, `registration.code_expires_at` (fifteen minutes), `registration.attempts`, `registration.origin_hash`, `registration.expires_at` (twenty-four hours), `registration.password_ciphertext`, `rate_limit_counter.key`, `rate_limit_counter.window_start`, `rate_limit_counter.count`, `audit_log_entry.before` and `audit_log_entry.after`
- [ ] T023 [P] Write the migration that turns on the isolation, forces it and writes the policies of every table in supabase/migrations/0003_rls_policies.sql, with `auth.uid()` for the person and with the function of the tenant for the home
- [ ] T024 [P] Write the migration that creates the function of the confirmation and the function of the tenant in supabase/migrations/0004_functions.sql, with the lock of the pending attempt and with an owner that cannot bypass the isolation
- [ ] T025 Implement the creation of the account in Supabase Auth at the confirmation in lib/auth/account.ts, with the administrative interface, from the server only
- [ ] T026 Implement the creation, the renewal and the revocation of the session in lib/auth/session.ts, with the cookie of the platform and the row of `session`
- [ ] T027 Implement the counting of the attempts in lib/auth/rate-limit.ts, with one atomic statement over `rate_limit_counter`
- [ ] T028 Apply the migrations to the local stack with `npm run db:migrate` and confirm that a query without the token of a session returns no row of a private development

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

- [ ] T029 [P] [US1] Write the failing end-to-end journey of the registration in tests/e2e/registration.spec.ts
- [ ] T030 [P] [US1] Write the failing unit test of the action of the submission in tests/unit/registration/submit-registration.test.ts
- [ ] T031 [P] [US1] Write the failing unit test of the action of the confirmation in tests/unit/registration/confirm-registration.test.ts

### Implementation for User Story 1

- [ ] T032 [P] [US1] Create the words of the registration in features/registration/content.ts, with the meta, the introduction and the fields
- [ ] T033 [P] [US1] Create the primitive of the input in components/ui/input.tsx
- [ ] T034 [P] [US1] Create the primitive of the label in components/ui/label.tsx
- [ ] T035 [P] [US1] Create the primitive of the checkbox in components/ui/checkbox.tsx
- [ ] T036 [US1] Create the field of the form, with its label, its help and its error, in features/registration/form/field.tsx
- [ ] T037 [US1] Create the form with react-hook-form and Zod in features/registration/form/registration-form.tsx, with the six fields of `private_development.name`, `private_development.kind`, `private_development.postal_code`, `person.name`, `person.email` and the password
- [ ] T038 [US1] Create the introduction that says the person will register their private development and become its first administrator in features/registration/sections/registration-intro.tsx
- [ ] T039 [US1] Implement the action of the form in features/registration/actions/submit-registration.ts, in the order of the contract, with the limits, the validation, the pending attempt and the sending of the code
- [ ] T040 [US1] Implement the action of the confirmation in features/registration/actions/confirm-registration.ts, with the creation of the account, the call of the function of the confirmation and the cookie of the session
- [ ] T041 [US1] Create the route of the form in app/(public)/registro/page.tsx
- [ ] T042 [US1] Create the route of the confirmation in app/(public)/registro/confirmar/page.tsx, with the field of the six digits and the button to return to the home
- [ ] T043 [US1] Show the message that the private development was created and that the person is its first administrator in app/(public)/registro/confirmar/page.tsx
- [ ] T044 [US1] Point the action of the landing page that registers a private development to `/registro` in features/landing/actions/action-button.tsx and features/landing/sections/hero-section.tsx

**Checkpoint**: User Story 1 works on its own — the product acquires a private development.

---

## Phase 4: User Story 2 - Be told what happens to the information they give (Priority: P1)

**Goal**: The page says what it collects, why it needs it and who sees it, and the
person accepts it before the registration continues.

**Independent Test**: Show the page to a person and ask them to say, in their own
words, what will happen to the information they are about to give.

### Tests for User Story 2 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T045 [P] [US2] Write the failing unit test of the acceptance of the notice in tests/unit/registration/privacy-notice.test.ts
- [ ] T046 [P] [US2] Write the failing end-to-end scenario of the dialog of the complete notice in tests/e2e/registration.spec.ts

### Implementation for User Story 2

- [ ] T047 [P] [US2] Create the primitive of the dialog in components/ui/dialog.tsx, with the trap of the focus
- [ ] T048 [US2] Add the brief notice, the complete notice (provisional, marked as such) and the label of the acceptance in features/registration/content.ts
- [ ] T049 [US2] Create the brief notice, the checkbox of acceptance and the dialog of the complete notice in features/registration/sections/privacy-notice.tsx
- [ ] T050 [US2] Refuse the submission when the notice was not accepted and say what the person has to do in features/registration/actions/submit-registration.ts
- [ ] T051 [US2] Return the focus to the element that opened the dialog and keep the values of the form in features/registration/sections/privacy-notice.tsx

**Checkpoint**: User Stories 1 and 2 work on their own — the person knows what happens to their data.

---

## Phase 5: User Story 3 - Come back to the registration when something did not work (Priority: P2)

**Goal**: Nothing stays half-created, the person can ask for a new code and can start
again without being blocked by their own attempt.

**Independent Test**: Interrupt a registration in its different steps and confirm that
the product is in a state a person can return to.

### Tests for User Story 3 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T052 [P] [US3] Write the failing unit test of the action that sends the code again in tests/unit/registration/resend-code.test.ts
- [ ] T053 [P] [US3] Write the failing unit test of the expiry of the attempt and of the code in tests/unit/registration/expiry.test.ts

### Implementation for User Story 3

- [ ] T054 [US3] Implement the action that sends the code again and invalidates the previous one in features/registration/actions/resend-code.ts, answering the same way whether the email exists or not
- [ ] T055 [US3] Show the message of the expired code and the way to ask for a new one in app/(public)/registro/confirmar/page.tsx
- [ ] T056 [US3] Show the message of the limit of attempts, without saying whether the email exists, in features/registration/content.ts and in features/registration/form/registration-form.tsx
- [ ] T057 [US3] Remember the address of the attempt in a signed cookie, so that the confirmation screen can send the code again, in features/registration/actions/submit-registration.ts and in lib/auth/session.ts
- [ ] T058 [US3] Delete the account when the write of the private development fails, so that nothing is left behind, in features/registration/actions/confirm-registration.ts
- [ ] T059 [US3] Create the scheduled route that purges the expired attempts and the windows of the counters in app/api/cron/purgar-registros/route.ts
- [ ] T060 [US3] Schedule the daily job of the purge in vercel.json

**Checkpoint**: User Stories 1, 2 and 3 work on their own — an interrupted registration is recoverable.

---

## Phase 6: User Story 4 - Register from a phone, with the keyboard alone and in both themes (Priority: P2)

**Goal**: The registration is complete on a phone, at 200 percent zoom, in the dark
theme and with the keyboard alone.

**Independent Test**: Complete a registration on a phone, at 200 percent zoom, with the
keyboard alone and in both themes.

### Tests for User Story 4 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T061 [P] [US4] Write the failing accessibility scan of the registration in tests/e2e/accessibility.spec.ts, in both themes and with zero serious and zero critical violations
- [ ] T062 [P] [US4] Write the failing end-to-end journey with the keyboard alone in tests/e2e/registration-keyboard.spec.ts

### Implementation for User Story 4

- [ ] T063 [US4] Make the form and the confirmation usable at 320 pixels wide and at 200 percent zoom, without sideways scrolling, in features/registration/form/registration-form.tsx and features/registration/sections/privacy-notice.tsx
- [ ] T064 [US4] Offer both themes following the preference of the system and with the tokens of the design system, in app/layout.tsx and styles/globals.css
- [ ] T065 [US4] Make every interactive element reachable with the keyboard and with a visible focus, in components/ui/input.tsx, components/ui/checkbox.tsx and components/ui/dialog.tsx

**Checkpoint**: All four stories work on their own.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: What improves the feature as a whole.

- [ ] T066 [P] Write the record of the review in docs/reviews/002-public-registration-review.md, with the numbers of the checks and the categories of the OWASP Top 10 that apply and the control of each one
- [ ] T067 [P] Update .env.example and the deployment notes in docs/ with the variables of the feature
- [ ] T068 Run the audit of the dependencies, the linter, the formatter, the types and the unit tests, and fix what they report
- [ ] T069 Measure the performance on the build of production with the gate of Lighthouse and fix what leaves its budget
- [ ] T070 Publish the feature in Vercel with the variables of the environment of the project of Supabase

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
Task: "Write the failing unit test of the action of the confirmation in tests/unit/registration/confirm-registration.test.ts"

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
- The tests of the end-to-end journey need the local stack of Supabase and the fake
  provider of the email, so that the journey is verified without a secret
- Commit after each task or group of related tasks
- Stop at any checkpoint to validate the story on its own
- Avoid: vague tasks, conflicts on the same file, and dependencies between stories
  that break their independence
