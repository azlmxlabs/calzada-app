# Data Model: Public Landing Page

**Phase**: 1 — Design and Contracts
**Date**: 2026-12-22
**Input**: [spec.md](./spec.md), [research.md](./research.md)

## Summary

This feature stores nothing. The landing page is a public page that reads no data and
writes no record: it has no account, it opens no table, and the backend of the project
(Supabase with PostgreSQL and Row Level Security) is not touched.

What the page does hold is described below as the content model — the typed shape of
the text and of the curated features that live in the repository — and the one piece
of state the browser keeps: the theme the visitor chose.

## Persistent entities

None. No table is created, no row is written, and no migration is part of this
feature. The tables of the product (private development, unit, charge, payment,
receipt, resident, committee, amenity) belong to the specifications that follow.

The absence of tenant data in this feature is the strongest form of the isolation the
principle VIII requires: there is no query path that could reach another private
development, because there is no query path at all.

## Content model

The content of the page is a typed module in the repository
(`src/features/landing/content.ts`). It is compiled into the page, and it is the
only place where the text of the page lives.

### `LandingPageContent`

| Field | Type | Rules |
| --- | --- | --- |
| `meta` | `PageMeta` | The title and the description of the page, in Mexican Spanish |
| `header` | `HeaderContent` | The headline, the supporting text and the two actions |
| `promise` | `PromiseContent` | The two statements the page makes about the product: what each person sees, and that the page shows less than the product offers |
| `groups` | `FeatureGroup[]` | The curated features, grouped by the three groups the product serves |
| `closing` | `ClosingContent` | The closing statement and the two actions, repeated at the end of the page |
| `clip` | `ClipContent` | The description, the alternative text and the assets of the header clip |

### `PageMeta`

| Field | Type | Rules |
| --- | --- | --- |
| `title` | `string` | Mexican Spanish, the name of the product and what the page is |
| `description` | `string` | Mexican Spanish, one sentence, without a claim the product cannot honour |

### `HeaderContent`

| Field | Type | Rules |
| --- | --- | --- |
| `headline` | `string` | The single heading-1 of the page; states what Calzada App is |
| `supportingText` | `string` | States who the product serves |
| `primaryAction` | `Action` | The registration |
| `secondaryAction` | `Action` | The sign-in |

### `Action`

| Field | Type | Rules |
| --- | --- | --- |
| `label` | `string` | Mexican Spanish, one verb phrase |
| `kind` | `'primary' | 'secondary'` | The registration is the primary action, the sign-in the secondary one |
| `href` | `null` | Always `null` in this feature: the screens they point to do not exist yet |

### `PromiseContent`

| Field | Type | Rules |
| --- | --- | --- |
| `isolation` | `string` | Mexican Spanish. States that every person sees only what belongs to their private development, and that the data of one private development is never shown to another (FR-005) |
| `moreThanShown` | `string` | Mexican Spanish. States that the product offers more than what the page shows (FR-020) |

Both statements are rendered as text of the page, near the features they belong to. They
are never carried by an icon alone.

### `ClosingContent`

| Field | Type | Rules |
| --- | --- | --- |
| `statement` | `string` | Mexican Spanish. The closing statement of the page, which repeats the invitation to register |
| `primaryAction` | `Action` | The registration, the same one the header carries |
| `secondaryAction` | `Action` | The sign-in, the same one the header carries |

### `FeatureGroup`

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'administrator' | 'committee' | 'resident'` | The three groups the product serves, from the vocabulary of the constitution |
| `title` | `string` | Mexican Spanish |
| `description` | `string` | Mexican Spanish, one sentence |
| `features` | `Feature[]` | At least one feature, at most five |

### `Feature`

| Field | Type | Rules |
| --- | --- | --- |
| `title` | `string` | Mexican Spanish, the name of the capability |
| `description` | `string` | Mexican Spanish, written for a person who does not know the product |
| `icon` | `LucideIcon` | A single icon from the icon set of the repository; decorative, with an empty alternative text |

Every feature listed here MUST be a real capability of the product, and the page MUST
say that the product offers more than what it shows.

### `ClipContent`

| Field | Type | Rules |
| --- | --- | --- |
| `alt` | `string` | The text alternative of the clip, describing what it shows, for a person who cannot see it |
| `poster` | `string` | The path of the still image, `/media/landing-header-poster.png` |
| `src` | `string` | The path of the clip, `/media/landing-header-clip.mp4` |
| `pauseLabel` | `string` | Mexican Spanish. The label of the control that pauses the clip, for example "Pausar el clip" |
| `resumeLabel` | `string` | Mexican Spanish. The label of the control that starts the clip again, for example "Reanudar el clip" |

## Client state

### `ThemePreference`

The only state the page keeps in the browser. It is not personal data, it never leaves
the browser, and it is removed when the visitor clears the storage of the browser.

| Field | Type | Rules |
| --- | --- | --- |
| `theme` | `'light' | 'dark'` | The theme the visitor chose |
| `key` | `'calzada-theme'` | The single key in `localStorage` |

State transitions:

| From | Event | To | Rule |
| --- | --- | --- | --- |
| *no stored value* | The page loads | The preference of the operating system | The page follows the system when the visitor has not chosen |
| `'light'` or `'dark'` | The page loads | The stored value | The stored choice wins over the system preference |
| `'light'` | The visitor switches | `'dark'` | The new value is written to the storage and applied to the document |
| `'dark'` | The visitor switches | `'light'` | The new value is written to the storage and applied to the document |
| any value that is not `'light'` or `'dark'` | The page loads | The preference of the operating system | An unrecognized stored value is ignored, so a corrupted storage never leaves the page without a theme |

The theme is applied to the `<html>` element as `data-theme`, before the first paint,
by the inline script of the root layout. The script reads the stored value, falls back
to the preference of the operating system, and sets the attribute. The page never
depends on JavaScript to be readable: without scripts the page uses the light theme and
stays complete.

## Relationships

There are none. The page has no entity that references another, because it has no
entity.

## Validation rules

- Every string of the content model is written in Mexican Spanish. The consistency
  check of the CI verifies that the page carries no English string, and the
  vocabulary of the constitution (`Privada`, `Edificio departamental`, `Comité de
  vecinos`, `Residente`, `Cuota`, `Moroso`, `Reporte mensual`, …) is used as it
  is written there.
- The three groups of `FeatureGroup.id` are exactly the three groups the product
  serves. A group with an empty list of features is a defect.
- `Action.href` is `null` in this feature. The type of the field allows a route
  later, and the component refuses to render a link while the value is `null`.
- The `id` of a group and the `kind` of an action are literal types, not free
  strings, so a typo does not compile.

## Boundaries with the next features

- The registration of the private development (feature 002) replaces `Action.href`
  of the registration with the route of the registration screen, and turns the action
  into a link. The sign-in does the same with its own screen.
- The private development registered by the visitor is not part of this model. It
  belongs to the data model of the feature 002, with its own tenant scoping.
