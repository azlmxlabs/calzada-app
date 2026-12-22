# Feature Specification: Public Registration of Private Developments

**Feature Branch**: `feature/TK-002-public-registration`
**Created**: 2026-12-22
**Status**: Draft
**Input**: User description: "The public registration of private developments and apartment buildings: a person registers their private development by themselves and becomes its first administrator."

## Context and boundaries

This feature delivers the public, self-service registration of a private development
(privada) or an apartment building (edificio departamental). A person who does not
have an account opens the registration from the landing page, states the name of their
private development, and becomes its first administrator.

The registration is the front door of the product: it creates the private development
and its first administrator in a single action, and nothing else. It does not create
residents, committee members, quotas, payments or projects. Those belong to the cores,
and to the specifications that follow.

The person who registers becomes the administrator of that private development. The
constitution already allows one account to hold several roles and one administrator to
administer more than one private development; this feature only creates the first
link between the two.

Everything the person states in the public form is personal data of a person and data
of a private development. It belongs to that private development and to no other, and
it is protected by the isolation rules of the constitution from the very first moment.

The interface of this feature is in Mexican Spanish, as the constitution requires. This
specification, the code and the identifiers are in English.

## Clarifications

### Session 2026-12-22

- Q: How is the identity of the person who registers confirmed? → A: The person
  receives a one-time code at the email they stated, and the private development is
  created only when they confirm it. The code expires, and asking for a new one
  invalidates the previous.
- Q: How much of the private development is stated during the registration? → A: The
  minimum. The registration asks for the name, the kind and the postal code of the
  private development, plus the name, the email and the password of the person. The
  rest of the configuration is done afterwards, in the administration core.
- Q: What does the person learn about the handling of their data? → A: The
  registration carries a brief privacy notice that states what is collected, why it
  is needed and that it is only seen by the people of their own private development,
  and the person must accept it before the registration can continue.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register a private development and become its first administrator (Priority: P1)

A person who administers a private development or an apartment building, and who has
never heard of Calzada App, opens the registration from the landing page. The page
says, before they type anything, what they are about to do: they will register their
private development and they will be its first administrator. The person states the
name of the private development, whether it is a private development or an apartment
building, its postal code, their name, their email and a password. The product sends
them a one-time code at that email, they confirm it, and the product tells them that
the private development was created and that they are its first administrator.

**Why this priority**: This is the whole point of the feature. Without it, the two
actions of the landing page lead nowhere and the product has no way to acquire a
private development. Everything else can wait; this cannot.

**Independent Test**: Can be fully tested by registering one private development from
a browser that has never used the product, confirming the code that is sent, and
confirming that the person ends with a private development and with the administrator
role on it.

**Acceptance Scenarios**:

1. **Given** a person on the registration page, **When** they read the page before
   typing anything, **Then** they read that they will register their private
   development and that they will be its first administrator, and they see every field
   they will be asked to fill in.
2. **Given** a person who fills in the form with a name of a private development, a
   kind, a postal code, a name, an email and a password, **When** they submit it,
   **Then** the product sends a one-time code to the email they stated, and it does
   not create the private development yet.
3. **Given** a person who received the code and confirms it, **When** the page
   answers, **Then** the private development is created with them as its first
   administrator, and the product says so plainly.
4. **Given** a person who has just registered, **When** they arrive at the product,
   **Then** they are signed in and they see only their private development, and the
   next step of the configuration is offered to them.
5. **Given** a person who submits the form with a field that is not valid, **When**
   the page answers, **Then** it says which field is wrong and what it expects, in
   Mexican Spanish, without losing what the person already typed.

---

### User Story 2 - Be told what happens to the information they give (Priority: P1)

A person is about to give their name, their email and the postal code of their home.
The page tells them, in words they can read, what it will collect, why it needs it,
and that it belongs to their private development and to nobody else. The person reads
that, accepts it, and decides.

**Why this priority**: The registration asks for personal data for the first time in
the life of the product. If the person cannot tell what happens to it, the
registration is not trustworthy, and the product loses the one visitor it has.

**Independent Test**: Can be fully tested by showing the registration page to a
person and asking them to say, in their own words, what will happen to the
information they are about to give.

**Acceptance Scenarios**:

1. **Given** a person on the registration page, **When** they read the page, **Then**
   they read what data is collected, why it is needed, and that it is only seen by the
   people of their own private development.
2. **Given** a person who has not accepted the notice, **When** they try to submit
   the form, **Then** the registration does not continue, and the page says what they
   have to do.

---

### User Story 3 - Come back to the registration when something did not work (Priority: P2)

A person tries to register and something goes wrong: the code they received does not
arrive, the code is wrong, or they closed the browser halfway. Nothing of theirs is
left half-created, and they can start again without being blocked by their own
attempt.

**Why this priority**: The registration is the first time a person gives the product
their trust, and it happens on a phone, on a connection that may fail. It is what
makes the difference between a visitor who tries again and a visitor who leaves.

**Independent Test**: Can be fully tested by interrupting a registration in its
different steps and confirming, after each interruption, that the product is in a
state a person can return to.

**Acceptance Scenarios**:

1. **Given** a person who closed the page before confirming their identity, **When**
   they return to the registration, **Then** their private development does not exist
   yet, and they can register again.
2. **Given** a person who does not receive the confirmation, **When** they ask for
   the code again, **Then** they receive a new code, and the one they had stops
   working.
3. **Given** a person who sends a wrong code, **When** the page answers, **Then** it
   says that the code is not correct, and their private development is not created
   until the code is confirmed.

---

### User Story 4 - Register from a phone, with the keyboard alone and in both themes (Priority: P2)

A person registers from a phone, at 200 percent zoom, in the dark theme, and some of
them navigate with the keyboard alone or with a screen reader. The registration is
complete and usable in every case, and the person is never asked for anything that
the small screen cannot show.

**Why this priority**: The people who administer a private development read from a
phone, and the product has to work there. A registration that only works on a
desktop loses exactly the visitor it was made for.

**Independent Test**: Can be fully tested by completing a registration on a phone, at
200 percent zoom, with the movement turned off, with the keyboard alone, and in both
themes.

**Acceptance Scenarios**:

1. **Given** a person on a phone at 320 pixels wide, **When** they fill in and submit
   the form, **Then** the form does not scroll sideways and every action is reachable.
2. **Given** a person who navigates with the keyboard alone, **When** they go through
   the form and submit it, **Then** they can reach every field, they can see where
   they are, and they are told what happened.
3. **Given** a person whose system asks for the dark theme, **When** the page opens,
   **Then** the page is shown in the dark theme with the same fields, and they can
   switch to the light theme.

### Edge Cases

- What happens when the email is already registered? The registration is refused with
  a message that says the email is already in use, without saying anything about the
  private development, the person or the account behind it.
- What happens when two people register private developments with the same name? It
  is allowed: the name is not an identifier, and the private developments are told
  apart by the postal code and by their own record. The product never shows one
  private development to another.
- What happens when the name of the private development is very long, or carries
  characters that are not letters? It is accepted up to a reasonable length, and the
  length and the characters are shown to the person before they submit.
- What happens when the postal code does not look like a Mexican postal code? It is
  refused with the expected format, in Mexican Spanish.
- What happens when the person does not accept the privacy notice? The registration
  does not continue, and nothing is created.
- What happens when the code arrives but it has expired? The page says that the code
  is no longer valid and offers to send a new one, and the private development is
  still not created.
- What happens when the service that sends the confirmation code fails? The page says
  that the confirmation could not be sent and offers to try again; nothing is created
  and nothing is lost.
- What happens when the person submits the form twice quickly? Only one registration
  is started, and the second submission is refused with a clear message.
- What happens when the person registers and later administers a second private
  development? That flow belongs to a later feature; this one creates only the first
  link.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The platform MUST provide a public registration page that any person
  can open without an account.
- **FR-002**: The page MUST state, before any field is filled in, that the person will
  register their private development and that they will become its first administrator.
- **FR-003**: The page MUST ask for the name of the private development, whether it is
  a private development or an apartment building, its postal code, the name of the
  person, their email and a password, and nothing else. The remaining configuration of
  the private development MUST NOT be asked in the registration.
- **FR-004**: The registration MUST create the private development and the first
  administrator in a single action: it is not possible to have one without the other.
- **FR-005**: The person who registers MUST obtain the administrator role on that
  private development, and the record of that role MUST say who assigned it and when.
- **FR-006**: The platform MUST validate every field before it creates anything: the
  name of the private development is not empty and is not longer than the platform
  accepts, the postal code has the expected format, the email has the shape of an
  email, and the password meets the minimum the constitution requires.
- **FR-007**: The platform MUST refuse a registration whose email is already in use,
  and the message MUST NOT reveal anything about the account, the person or the
  private development behind it.
- **FR-008**: The platform MUST confirm the identity of the person with a one-time
  code sent to the email they stated, and the code MUST expire and MUST be invalidated
  when a new one is requested.
- **FR-009**: The platform MUST NOT create the private development, the account or
  the role until the person confirms the code.
- **FR-010**: The registration MUST be atomic: an interrupted or refused attempt
  leaves no private development, no account and no half-created record.
- **FR-011**: The registration MUST be written to the audit log, with the actor, the
  moment, the affected entity and the values that were set, as the constitution
  requires of every privileged action.
- **FR-012**: The private development and the person who registered MUST be isolated:
  the new administrator sees only their own private development, and no query of the
  registration can return data of another private development.
- **FR-013**: The person MUST be signed in when the registration ends, and the
  session MUST be one the platform can revoke.
- **FR-014**: The page MUST carry a brief privacy notice that states what is
  collected, why it is needed and that it is only seen by the people of the person's
  own private development, and the person MUST accept it before the registration can
  continue.
- **FR-015**: The page MUST be written in Mexican Spanish, and every message of
  error MUST state what happened and what the person can do about it.
- **FR-016**: The page MUST be fully operable with the keyboard alone, MUST show a
  visible focus on every element the person can reach, and MUST pass the automated
  accessibility check with no serious or critical violations.
- **FR-017**: The page MUST be usable at 200 percent zoom and at a viewport width of
  320 pixels, without sideways scrolling of the form.
- **FR-018**: The registration MUST be offered in the light theme and in the dark
  theme, following the preference of the operating system when the person has not
  chosen, and both themes MUST use the tokens of the design system.
- **FR-019**: The page MUST reach the performance budgets of the project on a mobile
  connection with throttling, measured with the automated audit of the project.
- **FR-020**: The page MUST load no third-party script, no tracker and no pixel, and
  MUST set no cookie before the person is signed in.
- **FR-021**: The platform MUST limit how many registration attempts a single origin
  can make in a period, and MUST NOT disclose in its answers whether an email exists.
- **FR-022**: The registration MUST NOT ask for any payment data, MUST NOT create a
  charge, and MUST NOT offer any plan, price or payment.
- **FR-023**: The action of the landing page that registers a private development
  MUST lead to this registration; the action that signs in keeps leading nowhere
  until the sign-in screen is built in its own specification.
- **FR-024**: The registration MUST NOT create residents, committee members, quotas,
  payments, projects or any other record of the cores of the product.

### Key Entities

- **Private development**: the tenant of the product. It has a name, a kind (a
  private development or an apartment building), a postal code, the moment it was
  created and a state. It owns the people, the roles and the financial records of
  that home.
- **Person**: the account of a human being. It has a name, an email, a protected
  password and the state of its identity. It can hold several roles and can
  administer more than one private development.
- **Role assignment**: the link between a person and a role on a private
  development. The first role of a person is the administrator of the private
  development they registered.
- **Registration**: the attempt of a person to register a private development, from
  the moment the form is sent until the identity is confirmed or the attempt is
  abandoned.
- **Confirmation code**: the one-time code that proves the person controls the email
  they stated. It expires, and a new one invalidates the previous.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 90% of the people who start the registration finish it without help
  and without leaving the page, in less than three minutes.
- **SC-002**: 90% of the people who finish the registration can say, in their own
  words, that they became the first administrator of their private development.
- **SC-003**: 90% of the people who read the registration page can say what will
  happen to the information they give.
- **SC-004**: 100% of the private developments that exist have exactly one first
  administrator, and none of them exists without the confirmation of the email of
  that administrator.
- **SC-005**: 0 attempts of registration create two private developments, and 0
  refused attempts leave a partial record behind.
- **SC-006**: 0 accounts exist with the same email, and 0 answers of the
  registration reveal whether an email is registered.
- **SC-007**: 0 data of a private development is visible to the person of another
  private development.
- **SC-008**: The registration passes the automated accessibility check with zero
  serious and zero critical violations, and the whole flow is completable with the
  keyboard alone, on a phone, at 200 percent zoom and in both themes.
- **SC-009**: The registration page meets the performance budgets of the project on a
  mobile connection with throttling.
- **SC-010**: 100% of the registrations are recorded in the audit log with the actor,
  the moment, the entity and the values that were set.

## Assumptions

- The private development and the person who registers it are created together, and
  the person becomes the administrator of that private development; this is the
  decision the landing page already states to the visitor.
- The confirmation code is the way the product proves that the person controls the
  email they stated, and the email is also the way it recognizes them in the
  session; the sign-in screen is a separate specification and this one does not build
  it.
- The name of a private development is not an identifier: two private developments
  may carry the same name, and the product never shows one to the other.
- The private development starts with the minimum the registration collects; the rest
  of its configuration, its streets or its floors, its concepts of charge and its
  amenities are configured afterwards, in the administration core.
- The registration is free: the product has no plans, no prices and no payment in
  this feature.
- The session of the person is a server-side session that the platform can revoke,
  as the constitution requires of every session.
- The terms and conditions and the complete legal pages are not part of this feature;
  the privacy notice of the registration is, because the registration asks for
  personal data.
- The code that is sent to the email travels over the same channel as the session
  and the password, and it never appears in the logs of the platform.