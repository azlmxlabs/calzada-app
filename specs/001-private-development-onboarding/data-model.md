# Phase 1 Data Model: Private Development Registration and Structure

**Date**: 2026-12-22 | **Plan**: [plan.md](./plan.md) | **Contract**: [database-schema.sql](./contracts/database-schema.sql)

This document defines the entities of the feature in business terms, with the validation
rules that come from the functional requirements of the specification. The executable
version of these definitions is the SQL contract.

## Entity relationships

```text
Person (auth.users)
   |
   | 1 to 1, through the administrator account
   v
Administrator account
   |
   | 1 to many, through Role assignment
   v
Role assignment --> Private development
                        |
        +---------------+---------------+
        |               |               |
     Street           Floor        Audit record
```

A private development is the tenant. Every other record belongs to exactly one of
them, and a person reaches them only through a role assignment. The database enforces
that reach; the interface never decides it.

## Private development

The tenant itself: one private development or apartment building registered on the
platform.

| Field | Type | Rules |
|---|---|---|
| id | identifier | Generated automatically; never shown in a readable form and never sequential |
| name | text | Required; trimmed; between 1 and 120 characters |
| postal_code | text | Required; exactly five digits |
| location | structured value | Required at registration: municipality, chosen from a closed catalogue of the municipalities of Mexico, and the state that corresponds to it. Completed later by the administrator: street, number, interior, colony |
| structure_type | enumeration | Required; exactly one of: private development made of streets, or apartment building made of floors; never changes after registration |
| time_zone | text | Required; fixed for the whole product to the time zone of Mexico City; the operator never chooses it |
| created_at / updated_at | moment in time | Recorded automatically in UTC |
| created_by | person | The platform operator who registered it |

Validation rules from the specification:

- FR-002: the street, the number, the interior and the colony are not requested at
  registration; they are completed later by the administrator.
- FR-028 and FR-029: the municipality comes from a closed catalogue of the
  municipalities of Mexico, and the state follows from it; a municipality outside the
  catalogue is refused.
- FR-030: the private development and the account of the first administrator are
  created as a single action; when any part of it fails, neither is left behind.
- FR-004: the postal code must be exactly five digits.
- FR-005: the name must not be empty and must not exceed 120 characters.
- FR-006: a private development cannot repeat the combination of name and postal code.
- FR-015: the structure type cannot be changed after registration.

## Street

A street of a private development. It exists only when the structure type is streets.

| Field | Type | Rules |
|---|---|---|
| id | identifier | Generated automatically |
| private_development_id | private development | Required; a street always belongs to exactly one |
| name | text | Required; trimmed; between 1 and 80 characters; unique within the private development |
| created_at / updated_at | moment in time | Recorded automatically |

Validation rules: FR-010, FR-011 and FR-012. Removing a street never removes a
historical record that already refers to it; such records keep the reference and show
the street as no longer active.

## Floor

A floor of an apartment building. It exists only when the structure type is floors.

| Field | Type | Rules |
|---|---|---|
| id | identifier | Generated automatically |
| private_development_id | private development | Required; a floor always belongs to exactly one |
| number | whole number | Required; greater than zero; unique within the private development |
| label | text | Optional; at most 40 characters; changing it never changes the number |
| created_at / updated_at | moment in time | Recorded automatically |

Validation rules: FR-013 and FR-014.

## Person

The person who signs in. It is owned by the authentication service and is not defined
here; the product only reads from it, and it holds the email address and the password
in protected form. The full name of the first administrator is owned by the product,
in the administrator account record. A person may hold roles in more than one private
development, which is what makes the role toggle possible.

## Role assignment

The link between a person and a private development, carrying the role.

| Field | Type | Rules |
|---|---|---|
| id | identifier | Generated automatically |
| private_development_id | private development | Required |
| user_id | person | Required; a person may be an administrator of more than one private development |
| role | enumeration | Required; one of administrator, committee administrator, committee member, resident |
| created_at | moment in time | Recorded automatically |

The combination of private development, person and role is unique, so a role is never
applied twice.

This feature creates only the administrator role assignment. The remaining roles are
granted by later features.

## Administrator account

The account of the first administrator, created at the moment the private development
is registered. The account itself belongs to the sign-in service, which holds the
email address and the password in protected form; what the product owns is the full
name and the link to the private development.

| Field | Type | Rules |
|---|---|---|
| user_id | person | Required; the account created by the sign-in service |
| full_name | text | Required; trimmed; between 1 and 120 characters |
| created_at | moment in time | Recorded automatically in UTC |

Validation rules: FR-007, FR-023, FR-024, FR-025, FR-026, FR-027 and FR-030. The
password never reaches the tables of the product: it is handed to the sign-in service,
which stores it in protected form and never returns it. The confirmation of the
password is checked in the form and never sent anywhere. The password must have at
least eight characters, one uppercase letter, one number and one symbol. When the
email address already belongs to an existing account, the existing account is used, its
password is not changed, and only the role assignment is added. If any part of the
registration fails, neither the account nor the private development is left behind.

## Audit record

What changed, when, and who changed it. It is append-only: no role, and no person, can
modify or delete an audit record.

| Field | Type | Rules |
|---|---|---|
| id | identifier | Generated automatically |
| private_development_id | private development | Required; an audit record always belongs to one |
| actor_user_id | person | The person who made the change; empty only for the platform operator's registration |
| action | text | Required; what happened, for example private development registered or address changed |
| entity_type / entity_id | text and identifier | What was changed |
| changes | structured value | The values before and after the change |
| occurred_at | moment in time | Recorded automatically in UTC |

Validation rule: FR-018. The audit trail must contain no personal data beyond what is
needed to identify the actor and the affected record, in line with principle VIII.

## Rules that cross entities

- Street and floor are alternatives, never combined: a private development has streets
  or floors, decided once at registration.
- A person reaches a private development only through a role assignment on it.
- Every change to the information of a private development produces an audit record in
  the same transaction, so the trail cannot drift from the data.
- No record is deleted when its private development is affected: a removed street stays
  referenced by the historical records that used it.
- The account of the first administrator exists and can sign in from the moment the
  registration is saved; there is no pending state and no link to follow afterwards.

## States

A private development is active from the moment it is registered; this feature does not
define deactivation, which belongs to a later feature.

A role assignment is either present or absent. Removing it removes the access at once
and is recorded in the audit trail.
