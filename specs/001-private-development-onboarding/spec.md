# Feature Specification: Private Development Registration and Structure

**Feature Branch**: `feature/TK-009-refresh-feature-001-spec`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "As the first feature of Calzada App, the platform operator registers a new private development or apartment building with its basic details and the account of its first administrator, and the first administrator registers the streets or floors that make up its structure. This is the foundation of the Administration core."

## Context and boundaries

This feature establishes the first usable slice of the Administration core of Calzada App
for one private development. Everything else described in the constitution for the
Administration core (amenities, charge concepts, expense concepts, committee roles,
the residents' by-laws, the delinquency switch, expense receipt rules, folios, receipt
branding, and the permissions granted to the committee) is explicitly out of scope and
belongs to later features.

The user interface of this feature is in Mexican Spanish, as required by the
constitution. This specification, the code, and the identifiers are in English.

## Clarifications

### Session 2026-12-22

- Q: How does the administrator designated at registration access the product for the first time? → A: The operator registers the administrator's account directly, in the same form: the full name, the email address and the password with its confirmation are asked for. The account is ready to sign in as soon as the registration is saved, and no invitation email is sent for this feature.
- Q: The first answer to the question above was an invitation by email with a link to set the password. Why did it change? → A: The platform operator registers the first administrator face to face with the people of the private development, so the account is created complete at that moment and no email is needed. The invitation flow remains for residents and committee members, who are not in the same room as the administrator; that is a later feature.
- Q: Does this feature include the screen where a person signs in? → A: No. The sign-in screen and the session belong to a separate feature. This feature delivers the account ready to be used, with its role already granted, and it does not measure anything that depends on signing in.
- Q: Where do the municipality and the state of the private development come from? → A: From a closed catalogue of the municipalities of Mexico. The operator chooses the municipality from that catalogue, and the state follows from the chosen municipality, so the state is never written by hand and the same place is always recorded in the same way.
- Q: What must the password of the first administrator meet besides its length? → A: At least eight characters, at least one uppercase letter, at least one number and at least one symbol. The form states these requirements before the operator writes anything, and the system refuses to save a password that does not meet them, explaining which requirement is missing without repeating the password.
- Q: What is left in the system when the registration fails halfway? → A: Nothing. The private development and the account of the first administrator are created together or not at all. When any part of the registration fails, neither the account nor the private development is left behind, the operator is told in plain language that the registration was not completed, and the operator can try again without finding anything half created.
- Q: Which time zone do the dates of a private development use? → A: The whole product uses the time zone of Mexico City. The operator is not asked about it, and every private development shows its dates in that time zone.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register a new private development (Priority: P1)

The platform operator signs in to Calzada App and registers a private development so
that it can start operating on the platform. The operator enters the name of the
private development or apartment building, its postal code and its municipality, which
is chosen from a catalogue and which determines the state, and states whether the
structure is made of streets (a private development) or of floors (an apartment
building). The street address is not asked for at this step; the first administrator
completes it later from the private development. On submission, the private development
is created, the account of the first administrator is created with the full name, the
email address and the password the operator provides, and that person receives the
administrator role for that private development, ready to be used and without any
further step.

**Why this priority**: Nothing else in the product can exist without a private
development. This is the smallest slice that produces real value: one private
development exists and one person can administer it.

**Independent Test**: Can be fully tested by registering one private development from
a clean platform and confirming that the private development exists with its location
and structure, that the account of the first administrator was created with the
administrator role for it, and that the change appears in the audit trail, and
delivering no other value on its own.

**Acceptance Scenarios**:

1. **Given** a platform operator is signed in and no private development exists yet,
   **When** the operator registers a private development named Privada del Roble with
   postal code 06700, municipality Alvaro Obregon, state Ciudad de Mexico, and structure
   type Private development, **Then** the private development is created and appears in
   the list of private developments.
2. **Given** a platform operator is registering a private development, **When** the
   operator reaches the form, **Then** the form asks only for the name, the postal code,
   the municipality, the structure type, the full name of the first administrator, the
   email address of that person, the password and the confirmation of the password, it
   shows the state that corresponds to the chosen municipality without asking for it,
   and it does not ask for the street, the number, the interior or the colony.
3. **Given** a platform operator is registering a private development, **When** the
   operator provides the full name, the email address and the password of the first
   administrator, **Then** the account of that person is created and the administrator
   role for that private development is granted to that person, and to no other private
   development.
4. **Given** a private development that was registered with its first administrator,
   **When** the registration is confirmed, **Then** the account of that person exists
   and already holds the administrator role for that private development and for no
   other private development, and no further step is required of that person before
   the account can be used.
5. **Given** a private development already registered, **When** the operator tries to
   register another one with the same name and postal code, **Then** the system
   refuses it and explains in plain language that a private development with that name
   and postal code already exists.
6. **Given** the operator is entering a postal code, **When** the postal code does not
   have exactly five digits, **Then** the system refuses to save and explains that the
   postal code must have five digits.
7. **Given** the operator is registering a private development, **When** the operator
   confirms the form, **Then** the operator sees the registered private development
   with its name, postal code, municipality, the state that corresponds to the chosen
   municipality, and structure type, and sees the administrator role granted with the
   full name and the email address that were registered.

---

### User Story 2 - Register the streets of a private development (Priority: P2)

The administrator of a private development signs in and registers the streets of the
private development, so that residents can later be located by their street and the
committee can refer to specific streets when recording collections.

**Why this priority**: This is the second half of the structure of a private
development. It is useful on its own, but the private development must exist first.

**Independent Test**: Can be fully tested by signing in as the administrator of a
registered private development, registering one street, and confirming that the street
is listed and can be renamed or removed.

**Acceptance Scenarios**:

1. **Given** an administrator is signed in to a private development whose structure is
   made of streets, **When** the administrator registers the street Avenida Roble,
   **Then** the street appears in the list of streets of that private development.
2. **Given** a private development that already has the street Avenida Roble,
   **When** the administrator registers Avenida Roble again, **Then** the system
   refuses it and explains that a street with that name already exists in this private
   development.
3. **Given** a private development whose structure is made of floors, **When** the
   administrator opens the structure section, **Then** the street option is not
   available and the floors option is shown instead.
4. **Given** a registered street, **When** the administrator renames it to Avenida
   Cedro, **Then** the new name is shown everywhere the street appears.
5. **Given** a private development with no streets registered yet, **When** the
   administrator opens the private development, **Then** the system states plainly
   that no streets have been registered yet and offers the option to register the
   first one.

---

### User Story 3 - Register the floors of an apartment building (Priority: P2)

The administrator of an apartment building signs in and registers the floors of the
building, so that residents can later be located by their floor and unit.

**Why this priority**: Same value as the streets, for the apartment building case. It
is independent of the streets case and can be delivered separately.

**Independent Test**: Can be fully tested by registering an apartment building,
registering two floors, and confirming that both floors are listed with their number
and label.

**Acceptance Scenarios**:

1. **Given** an administrator is signed in to an apartment building whose structure is
   made of floors, **When** the administrator registers floor 4 with the label Cuarto
   piso, **Then** the floor appears in the list of floors with number 4.
2. **Given** an apartment building that already has floor 4, **When** the administrator
   registers floor 4 again, **Then** the system refuses it and explains that a floor
   with that number already exists in this building.
3. **Given** a registered floor, **When** the administrator changes its label, **Then**
   the new label is shown and the floor number is never changed by a label change.

---

### User Story 4 - Review and correct the registered information (Priority: P3)

The administrator of a private development reviews the information that was registered
and corrects what is wrong, so that the location, the street address, the structure and
the contact details stay accurate over time.

**Why this priority**: Corrections are needed but the private development is usable
without them. They are also a natural part of maintenance.

**Independent Test**: Can be fully tested by adding the street address of a registered
private development and confirming that the new address is shown and that the change is
recorded.

**Acceptance Scenarios**:

1. **Given** a registered private development that has no street address yet,
   **When** the administrator adds the street address, **Then** the new address is saved
   and shown, and the change is recorded with the moment it happened and who made it.
2. **Given** a private development that already has streets, **When** the administrator
   tries to change the structure type from streets to floors, **Then** the system
   refuses the change and explains that the structure type cannot be changed once the
   private development has been registered.
3. **Given** a registered street that no longer exists, **When** the administrator
   removes it, **Then** the street is no longer offered for selection and the removal
   is recorded.

### Edge Cases

- What happens when the operator registers a private development whose name differs
  only in accents or capitalization from an existing one in the same postal code? The
  system treats them as different and allows the registration, because two different
  private developments may legitimately share a name.
- What happens when the administrator registers the first street of a private
  development and the name has leading or trailing spaces? The spaces are removed and
  the street is stored with its name as written.
- What happens when the structure type is streets and the administrator removes the
  last street? The private development remains valid and shows that it has no streets
  registered yet.
- How does the system handle an email address that is already used by an account
  belonging to another private development? The account is not duplicated, its password
  is not changed; the existing account gains the administrator role for the new private
  development, and the existing private development keeps its own permissions.
- How does the system handle a first administrator whose email address is already an
  administrator of another private development? That person simply gains the
  administrator role in the second private development as well, and each private
  development keeps its own permissions. Moving between them is done with the role
  toggle, which belongs to a later feature.
- What happens when the operator submits the registration form twice by accident? Only
  one private development is created, and the operator is taken to that private
  development rather than to a duplicate.
- What happens when a municipality of Mexico is not in the catalogue? The system refuses
  to save and explains that the municipality is not one of the available ones, so that
  the operator can choose it from the list instead of writing it.
- What happens when the catalogue and the country change over time? A private
  development that was registered keeps the municipality and the state it was
  registered with, even if the catalogue changes later.
- What happens when the two passwords written in the form do not match? The system
  refuses to save, states that the passwords do not match, and asks the operator to
  write them again.
- What happens when the password does not meet the requirements? The system refuses to
  save and states which requirement is missing, without repeating the password.
- What happens when the operator writes a password in a field that is not the password
  field? The system never stores it, and it never appears in the errors or in the
  records of the change.
- What happens when the operator writes a password in a field that is not the password
  field? The system never stores it, and it never appears in the errors or in the
  records of the change.
- What happens when a private development has no street address yet? The system states
  plainly that the address is pending, and the administrator is offered the option to
  complete it from Editar datos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The platform MUST allow an authorized platform operator to register a new
  private development.
- **FR-002**: The registration MUST capture the name of the private development, its
  postal code, its municipality, and its structure type, together with the full name,
  the email address and the password of the first administrator. It MUST NOT request the
  street, the number, the interior or the colony at this step.
- **FR-003**: The structure type MUST be exactly one of: private development made of
  streets, or apartment building made of floors.
- **FR-004**: The postal code MUST be validated as exactly five digits before the
  private development is saved.
- **FR-005**: The name of the private development MUST NOT be empty and MUST NOT
  exceed 120 characters.
- **FR-006**: The system MUST refuse to register two private developments with the
  same name and the same postal code, and MUST state this in plain language.
- **FR-007**: The registration MUST capture the full name, the email address and the
  password of the first administrator, and MUST create the account of that person with
  the administrator role for the private development being registered.
- **FR-008**: The registration MUST ask for the password twice and MUST refuse to save
  when the two entries do not match, explaining the mismatch in plain language.
- **FR-009**: The platform MUST keep every piece of information about a private
  development inaccessible to any account that does not belong to it, and MUST verify
  this with automated tests.
- **FR-010**: The administrator MUST be able to register a street in a private
  development whose structure type is streets.
- **FR-011**: A street name MUST NOT be empty and MUST NOT exceed 80 characters, and
  MUST NOT repeat within the same private development.
- **FR-012**: The administrator MUST be able to rename or remove a street of their
  private development, and the removal MUST NOT delete any historical record that
  already refers to that street.
- **FR-013**: The administrator MUST be able to register a floor in an apartment
  building, identified by its number and an optional label.
- **FR-014**: A floor number MUST be a positive integer and MUST NOT repeat within the
  same apartment building, and the label MUST NOT exceed 40 characters.
- **FR-015**: The system MUST refuse to change the structure type of a private
  development once the private development has been registered, and MUST explain this in
  plain language.
- **FR-016**: The administrator MUST be able to view and update the name, the
  municipality, the state and the street address of their private development, and every
  such change MUST be recorded with the moment it happened and who made it.
- **FR-017**: The administrator MUST be able to see, at any time, whether their private
  development has any streets or floors registered yet, in plain language.
- **FR-018**: Every change to the information of a private development MUST be recorded
  in an audit trail that the administrator can consult and that no administrator can
  modify or erase.
- **FR-019**: Every screen of this feature MUST be fully operable with the keyboard
  alone, MUST label every field and every error, and MUST pass the automated
  accessibility check with no serious or critical violations.
- **FR-020**: Every message shown to a person MUST be written in Mexican Spanish, and
  every error MUST state what happened and what the person can do about it.
- **FR-021**: The system MUST show an empty state with a clear call to action when a
  private development has no streets or no floors registered yet.
- **FR-022**: No screen of this feature MUST expose information belonging to another
  private development, whether through a list, a search, an error message, or a direct
  request.
- **FR-023**: The email address of the first administrator MUST be validated before the
  registration is saved, and the account MUST be usable for signing in as soon as the
  registration is saved, without any further step for that person.
- **FR-024**: When the email address provided already belongs to an account, the
  system MUST NOT create a duplicate account and MUST NOT change the password of the
  existing account; it MUST grant the administrator role for the new private development
  to that existing account and MUST explain the situation in plain language.
- **FR-025**: The system MUST NOT write the password in any log, error message, record
  of the change, or any place a person who is not the administrator can read it.
- **FR-026**: The password MUST meet a minimum of eight characters and MUST contain at
  least one uppercase letter, at least one number and at least one symbol. The system
  MUST refuse to save a password that does not meet these requirements and MUST explain
  which requirement is missing. The password MUST NOT be stored, written down or sent
  anywhere in plain text; it MUST be held only by the sign-in service that protects it.
- **FR-027**: The full name of the first administrator MUST NOT be empty and MUST NOT
  exceed 120 characters, and MUST be recorded together with the account.
- **FR-028**: The municipality MUST be chosen from a closed catalogue of the
  municipalities of Mexico, and the state MUST be the one that corresponds to the chosen
  municipality. The operator MUST NOT write the state by hand.
- **FR-029**: The registration MUST refuse to save when the municipality is not part of
  the catalogue, and MUST explain in plain language that the municipality is not one of
  the ones available.
- **FR-030**: The registration MUST create the private development and the account of
  the first administrator as a single action: when any part of it fails, neither the
  account nor the private development is left behind, the operator is told that the
  registration was not completed, and no half-created record remains.
- **FR-031**: Every date and moment of the product MUST be shown in the time zone of
  Mexico City, and the operator MUST NOT be asked to choose a time zone.

### Key Entities

- **Private development (Privada)**: The tenant. Holds the name, postal code, address,
  structure type, and the moment it was registered. It owns streets, floors, amenities,
  concepts, and people, in later features.
- **Address**: Postal code, street, number, interior, colony, municipality, and state,
  belonging to exactly one private development.
- **Structure element**: A street (in a private development) or a floor (in an apartment
  building). Belongs to exactly one private development. Carries a name for streets, a
  number and an optional label for floors.
- **Person (account)**: The person who signs in. May hold the administrator role in
  more than one private development.
- **Role assignment**: The link between a person and a private development, carrying
  the role: administrator, committee administrator, committee member, or resident.
- **Administrator account**: The account of the first administrator, holding the full
  name, the email address and the password protected by the sign-in service. It is
  created at the moment the private development is registered, and it carries the
  administrator role for that private development from that moment.
- **Audit record**: What changed, when, and who changed it, for the information of a
  private development.

## Out of Scope

The following belong to later features and MUST NOT be built as part of this one:

- The sign-in screen, the session, and the way a person recovers a forgotten
  password.
- The role toggle, which is what lets a person move between the private
  developments where they hold a role.
- Amenities, charge concepts, expense concepts, and the committee role catalogue.
- Invitations to residents and to committee members.
- The residents' by-laws (reglamento vecinal).
- The delinquency (morosidad) switch and the delinquency rules.
- Expense receipt capture rules, folio configuration, and receipt branding.
- The permissions that allow the committee to create concepts or modify quota values.
- Payments, expenses, surveys, announcements, projects, amenities rental, complaints,
  monthly reports, and anything reserved to the committee or resident cores.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A platform operator completes the registration of a private development,
  including the first administrator, in under 3 minutes without external help.
- **SC-002**: Within 60 seconds of the registration, the account of the first
  administrator exists, holds the administrator role for the private development that
  was just registered, and holds no role in any other private development, and the
  private development shows its name, location and structure.
- **SC-003**: 100% of attempts to register a duplicate street name or duplicate floor
  number within the same private development are refused with a message that names the
  conflicting element.
- **SC-004**: 100% of automated cross-private-development access attempts are rejected,
  with no information about the other private development present in the response.
- **SC-005**: Every screen passes the automated accessibility check with zero serious
  and zero critical violations, and every flow is completable with the keyboard alone.
- **SC-006**: 100% of changes to the information of a private development appear in the
  audit trail with the moment and the person who made the change.
- **SC-007**: In a private development with 200 streets or floors, a person finds the
  element they need within 3 seconds.
- **SC-008**: No screen of this feature shows an empty state without an explanation of
  what is missing and how to add it.
- **SC-009**: 100% of the registrations whose two passwords do not match are refused
  with a message that states the mismatch, and no account is created in those cases.

### Quality gates inherited from the constitution

- The change is reviewed against the OWASP Top 10 and every applicable control is in
  place.
- Tenant isolation is enforced by construction and covered by automated tests.
- The unit, end-to-end, and regression scenarios defined for this feature are written
  before implementation and pass before the feature is considered done.
- Every interface text is Mexican Spanish; every identifier and comment is English.
- The performance budgets of the constitution are met, with Lighthouse run for the
  interface changes.

## Assumptions

- The platform operator is a person of the company operating Calzada App, with
  authority to create private developments. Self-registration by the public is not
  part of this feature.
- The first administrator is identified by full name and email address, and the
  platform operator chooses the initial password on their behalf at registration. This
  feature creates the account, grants the administrator role at the same moment, and
  does not send any email for that account.
- The operator and the first administrator agree on the password outside the product.
  The person may change it later, and the change of password belongs to a later
  feature.
- The password requirements are stated in the interface before the operator writes the
  password, so that the person knows the rules before choosing the password and not
  after being refused.
- The sign-in service stores the password in protected form and never returns it, so
  the product never keeps a copy of it in plain text.
- The identity of the person signing in is provided by the platform's sign-in
  mechanism, which is decided together with the technology stack.
- The screen where the operator signs in belongs to a separate feature. This feature
  depends on that one being available, because the registration form is only reachable
  once the operator has signed in.
- A private development always has exactly one structure type, chosen at registration
  and never changed afterwards.
- Streets and floors are optional at registration: a private development may exist
  before its structure is complete.
- Postal codes are Mexican five-digit codes and are stored as five characters. The
  postal code is checked for its shape only; it is not matched against the catalogue
  of municipalities.
- The catalogue of municipalities of Mexico is part of the product data and is
  maintained by the operating company. Every municipality in the catalogue belongs to
  exactly one state, and the state of a private development is never written by hand.
- The whole product shows dates in the time zone of Mexico City. No private
  development chooses its own time zone.
- Addresses are captured with the fields a Mexican address needs: street, number,
  interior, colony, municipality, and state, of which the postal code, street, number,
  colony, municipality, and state are required.
- The next features will reuse the private development, structure element, role
  assignment, and audit record concepts defined here, and the wording of these
  entities is not to be renegotiated later.
