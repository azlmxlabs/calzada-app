# Quickstart: Public Registration of Private Developments

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22

This guide is the validation of the public registration. It states what is needed to
run it, what is run, and what must be observed for the feature to be accepted. It is
a run guide, not an implementation guide: the code lives in the tasks.

---

## Prerequisites

| Requirement | Version | How to check |
| --- | --- | --- |
| Node.js | 22 LTS | `node --version` |
| npm | 10 or later | `npm --version` |
| Git | any | `git --version` |
| Docker | any recent | `docker --version` |
| Supabase | — | The local stack of the command line (`npx supabase start`), or the project of the company |
| A transactional email provider | — | Only to send real email. The tests use a fake one, so it is not needed to validate |

The database is the only thing this feature needs that the landing page did not.

---

## Bring up the database

The tests and the local run use the same SQL files that the production database runs.
The command line of Supabase starts the whole stack locally —PostgreSQL 16 and the
authentication service— so that the journey can be verified without touching the
project of the company:

```bash
npx supabase start
```

Then apply the migrations, which are the files of `supabase/migrations/` in order:

```bash
npx supabase db push                    # the local stack
npx supabase db push --linked           # the project of the company, once linked
```

The migrations create the schema, the tables, the policies of the isolation, the role
of the application —the role that cannot bypass them— and the function of the
confirmation.

The types of the data are generated from the schema and live in
`lib/db/database.types.ts`:

```bash
npx supabase gen types typescript --local > lib/db/database.types.ts
```

## The configuration

Copy the example and fill it in:

```bash
cp .env.example .env.local
```

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | The address of the project of Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The key of the client, which carries the token of the session |
| `SUPABASE_SERVICE_ROLE_KEY` | The key of service. It stays in the server and never reaches the browser |
| `PASSWORD_CIPHER_KEY` | The key that protects the password while the attempt lives |
| `RESEND_API_KEY` | The credential of the provider of the email |
| `EMAIL_FROM` | The address of the sender, of a domain of the company |
| `CRON_SECRET` | The secret that the scheduled route checks |

## Install and run

```bash
npm install
npm run dev            # the registration is served at http://localhost:3000/registro
```

The production build, which is what the performance budget is measured on:

```bash
npm run build
npm run start
```

---

## The environment of the tests and the environment of the production

The journey of the registration is verified against the local stack of the command
line, with the fake provider of the email, and it is published against the project of
the company. The two environments are equivalent in what the feature does, and they
differ in these things:

| | The tests | The production |
| --- | --- | --- |
| Database | The local stack of the command line (`npx supabase start`), PostgreSQL 16 | The project of the company, PostgreSQL 16 |
| Who applies the migrations | `npm run db:migrate`, which pushes the files of `supabase/migrations/` to the local stack | `npm run db:migrate:linked`, which pushes them to the linked project |
| Provider of the email | The fake of `lib/email/provider.ts`: it keeps the message instead of sending it, so no secret and no message leave the machine | Resend, with the key of the account of the company |
| Authentication | The accounts are created by the server at the confirmation, in both environments | The same |
| Session of the browser | The cookie of the platform, in both environments | The same |
| The limit of the attempts | The counters of the table of the database, in both environments | The same |
| Seed of the data | None: the journey creates everything it needs | None |

The difference that matters for the validation is the provider of the email: the
journey is verified without a secret and without sending a single message, and the
code that the feature would have sent is read from the fake.

## The automated checks

```bash
npm run lint           # ESLint 9, must report no error
npm run format:check   # Prettier 3, must report no file out of format
npm run typecheck      # TypeScript in strict mode, must report no error
npm run test           # Vitest 4: the validation, the hash, the code, the limits
npm run test:e2e       # Playwright: the whole journey of the registration
npm run test:a11y      # the accessibility scan, in both themes
npm run audit:deps     # the audit of the dependencies, must report no vulnerability
npm run db:migrate     # applies the migrations of supabase/migrations/ to the local stack
npm run lighthouse     # the performance budget of the constitution
```

The end-to-end scenarios need the database: they apply the migrations and they use
the fake provider of the email, so that the journey can be verified without a secret
and without sending a single message.

---

## The journey, by hand

This is the part that proves the feature from the point of view of the person.

1. Open `http://localhost:3000/registro` with the dark theme of the operating
   system. The page shows the introduction, the six fields, the brief notice and the
   checkbox. Nothing asks for a card, nothing asks for money.
2. Press the action **Registrar mi privada** of the landing page. It must land here,
   and it must not ask for anything.
3. Fill the form with a name of a private development, the kind, a postal code of
   five digits, a name, an email that is not registered and a password of eight
   characters with a letter, a number and a symbol. Send it.
4. The page must show the screen of the confirmation: the message that the email must
   be confirmed before signing in, the field of the code, the button to send it again
   and the button to return to the home. **Nothing** must have been created yet: the
   person, the home and the role do not exist until the code is confirmed.
5. Open the email. It is in Mexican Spanish, it names the private development and it
   carries the six digits. The code expires in fifteen minutes.
6. Type the code. The product must say that the private development was created and
   that the person is its first administrator, and the person must be signed in.
7. Press the button to return to the home, and check that the action that signs in
   still leads nowhere, because the sign-in screen is its own specification.
8. Walk the page with the keyboard alone, from the first field to the checkbox. Every
   field must be reachable, the focus must be visible, and the dialog of the complete
   notice must open and close without losing what was typed.
9. Open the dialog of the complete privacy notice. It must be the complete text, in
   Mexican Spanish.
10. Send the form again with the same email. It must be refused with a message that
    says the email is already in use, and it must not say anything else.
11. Fill the form with a password of seven characters and send it. It must say which
    rule of the password is not met, in Mexican Spanish, and it must keep what was
    typed.
12. Confirm the limit of attempts: send the form more than five times from the same
    origin in ten minutes. The page must say that there were too many attempts, and it
    must not say whether the email exists.

---

## The measurement of the performance

```bash
npm run build
npm run start -- --port 3000
npm run lighthouse
```

The budget is the one of the constitution: the performance, the accessibility and the
best practices of Lighthouse, the largest contentful paint, the total blocking time
and the cumulative layout shift. The audit fails when a measurement leaves its
budget.

---

## The record of the review

The review of the pull request is written in `docs/reviews/002-public-registration-review.md`,
with the numbers of the checks, the walk with the keyboard, and the categories of the
OWASP Top 10 that apply to this change and the control that each one has.

---

## What is not needed to validate this feature

- A domain of the company: the publication is a decision of the operating company,
  like it was for the landing page.
- A real email provider: the fake one of the tests is enough for the journey.
- The screen of the sign-in: it belongs to its own specification.
- The configuration of the home: it belongs to the administration core.