# Quickstart: Private Development Registration and Structure

**Date**: 2026-12-22 | **Plan**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

This guide explains how to run the feature locally and how to verify that it behaves as
the specification requires. It is a validation guide, not an implementation guide: the
code belongs to the task phase and to the implementation phase.

## Prerequisites

- Node.js 22 LTS or newer (Next.js 16 requires 20.9 or newer).
- Docker, for the local Supabase stack (database, authentication and storage).
- The Supabase CLI, for the local stack, the migrations and the generated types.
- A Supabase project for the shared environment, with the project reference and the
  public and service keys in the environment file.

## Setup

1. Install the dependencies.

   ```bash
   npm install
   ```

2. Copy the example environment file and fill it in.

   ```bash
   cp .env.example .env.local
   ```

   The environment file holds the Supabase URL, the public key and the service key. The
   service key is only ever used on the server, is never prefixed with the public
   environment variable name that reaches the browser, and is ignored by version control.

3. Start the local Supabase stack and apply the migrations of this feature.

   ```bash
   supabase start
   supabase db reset
   ```

   The migrations live in the supabase/migrations folder and are the executable form of
   the data model. They create the tables, the isolation policies and the function that
   registers a private development.

4. Generate the database types.

   ```bash
   supabase gen types typescript --local > src/types/database.ts
   ```

5. Seed the development environment with synthetic data only.

   ```bash
   supabase db reset --linked
   ```

   The seed creates the catalogue of municipalities, two private developments, two
   administrators with different roles, streets, floors and audit records. No real
   resident data is ever used.

6. Start the application.

   ```bash
   npm run dev
   ```

## Everyday commands

| Purpose | Command |
|---|---|
| Run the application | npm run dev |
| Production build | npm run build |
| Unit and component tests | npm run test |
| End-to-end tests | npm run test:e2e |
| Accessibility scan | npm run test:a11y |
| Type checking | npm run typecheck |
| Lint and format check | npm run lint |
| Performance budget | npm run lighthouse |

## How to verify the acceptance scenarios

Each scenario below points at the evidence that proves it, so the validation is not a
matter of opinion.

### Registering a private development

- Sign in as the platform operator and register Privada del Roble with postal code
  06700, the municipality Alvaro Obregon chosen from the catalogue, the structure type
  private development, and the first administrator María Fernanda López with her email
  address and a password that has at least eight characters, one uppercase letter, one
  number and one symbol.
- Expected: the private development appears in the list with the state that corresponds
  to the chosen municipality, and the account of the first administrator exists with the
  administrator role for that private development.
- Evidence: the end-to-end test create-private-development, and the audit trail row
  written by the database trigger.

### Refusing a password that does not meet the requirements

- Register a private development with a password of seven characters.
- Expected: the system refuses to save and explains which requirement is missing.
- Evidence: the unit test of the registration schema.

### Refusing a municipality outside the catalogue

- Try to register a private development with a municipality that is not in the
  catalogue.
- Expected: the system refuses to save and explains that the municipality is not one of
  the available ones.
- Evidence: the unit test of the registration schema and the database constraint.

### Refusing a password that does not match

- Register a private development and write a different password in the confirmation.
- Expected: the system refuses to save, explains that the passwords do not match, and no
  account and no private development are created.
- Evidence: the unit test of the registration schema.

### Refusing a duplicate

- Register another private development with the same name and postal code.
- Expected: the system refuses it and explains that a private development with that name
  and postal code already exists.
- Evidence: the end-to-end test reject-duplicate-private-development.

### Refusing an invalid postal code

- Enter a postal code with four digits.
- Expected: the system refuses to save and explains that the postal code must have five
  digits.
- Evidence: the unit test of the registration schema.

### Streets and floors

- Sign in as the administrator of a private development made of streets and register
  Avenida Roble. Register it again.
- Expected: the second attempt is refused, naming the street that already exists.
- Evidence: the end-to-end test register-street and reject-duplicate-street.
- Open an apartment building as its administrator.
- Expected: the street option is not offered and the floors option is shown.
- Evidence: the end-to-end test structure-type-decides-the-option.

### Isolation between private developments

- Sign in as the administrator of private development A and request the streets of
  private development B directly.
- Expected: the request is refused and the response contains nothing about private
  development B.
- Evidence: the end-to-end test cross-private-development-access-is-refused, and the
  policy test of the isolation rules in the database.

### Accessibility

- Run the accessibility scan over the screens of this feature.
- Expected: no serious and no critical violations, and every flow completable with the
  keyboard alone.
- Evidence: the report of npm run test:a11y, stored as an artifact of the pipeline.

### Audit trail

- Correct the address of the private development and read the audit trail.
- Expected: the change appears with the moment it happened and who made it, and no
  audit record can be modified or deleted.
- Evidence: the end-to-end test audit-trail-records-the-change.

## Notes

- The unit, end-to-end and regression scenarios must be written before the
  implementation, in the task phase, and they are the scenarios listed here.
- The seed data is synthetic. If any of it resembles a real person or a real private
  development, it must be changed before the branch is merged.
- The performance budget is verified with npm run lighthouse against a production build,
  not against the development server.