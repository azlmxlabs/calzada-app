# DESIGN.md — Calzada App Design System

**Version**: 1.0.0 | **Status**: Approved | **Date**: 2026-12-22

This document is the single source of truth for the visual style of Calzada App, as
required by principle VII of the constitution. Styles are implemented with the tokens
defined here. No literal colour, spacing, radius, elevation or font size may be written
in component code, and a new token is added to this document in the same task that
uses it.

The tokens are expressed for Tailwind CSS v4 with its CSS-first configuration, in the
file styles/globals.css, using the theme directive. The component inventory is
built with shadcn/ui, whose source code lives in components/ui, so that every
component can be aligned with these tokens.

## Principles of the visual language

- Calm and institutional. The product manages money and the common life of a private
  development, so the interface is quiet, orderly and trustworthy.
- One idea per screen. Each screen has a single purpose and a single primary action.
- Nothing decorative. Ornament that does not carry meaning is not used.
- Colour never carries meaning alone. Every status is also stated in words, and every
  state of a component has a visible focus indicator.
- Mexican by default. Spanish (Mexico) text, Mexican peso amounts, and Mexican date
  and address conventions.

## Colour tokens

### Palette

Each colour is declared with the steps used by the interface. The contrast note is the
measured ratio against the surface it is used on, and every text colour meets or
exceeds 4.5:1.

| Token             | Light   | Dark    | Contrast                        | Used for                         |
| ----------------- | ------- | ------- | ------------------------------- | -------------------------------- |
| primary-50        | #F0FDFA | #042F2E | —                               | Tinted surfaces                  |
| primary-100       | #CCFBF1 | #134E4A | —                               | Tinted borders                   |
| primary-500       | #14B8A6 | #2DD4BF | 2.3:1 on white, decorative only | Accents, focus ring              |
| primary-600       | #0D9488 | #14B8A6 | 3.9:1 on white, decorative only | Buttons, active states           |
| primary-700       | #0F766E | #0D9488 | 5.4:1 on white                  | Primary button background, links |
| primary-900       | #134E4A | #CCFBF1 | 12.6:1                          | Primary text on tinted surfaces  |
| surface           | #FFFFFF | #0B1220 | —                               | Page background                  |
| surface-muted     | #F8FAFC | #111C2E | —                               | Cards, table headers             |
| surface-raised    | #FFFFFF | #16233A | —                               | Dialogs, dropdowns, sticky bars  |
| border            | #E2E8F0 | #24334D | —                               | Dividers, field borders          |
| border-strong     | #CBD5E1 | #33455F | —                               | Hover borders, table header edge |
| foreground        | #0F172A | #E2E8F0 | 17.9:1 on surface               | Body text                        |
| foreground-muted  | #475569 | #A8B6C8 | 7.5:1 on surface                | Secondary text, captions         |
| foreground-subtle | #64748B | #8FA0B5 | 4.6:1 on surface                | Placeholders, helper text        |

### Semantic tokens

These are the tokens components must use. A component never reaches for a palette step
directly; it uses the semantic token, so the theme can be changed in one place.

| Token                  | Light            | Dark             | Used for                            |
| ---------------------- | ---------------- | ---------------- | ----------------------------------- |
| background             | surface          | surface          | Page background                     |
| foreground             | foreground       | foreground       | Body text                           |
| card                   | surface-raised   | surface-raised   | Cards and panels                    |
| card-foreground        | foreground       | foreground       | Text inside cards                   |
| primary                | primary-700      | primary-600      | Primary buttons, selected items     |
| primary-foreground     | #FFFFFF          | #042F2E          | Text on the primary colour          |
| secondary              | surface-muted    | surface-raised   | Secondary buttons                   |
| secondary-foreground   | foreground       | foreground       | Text on the secondary colour        |
| muted                  | surface-muted    | surface-muted    | Subtle backgrounds                  |
| muted-foreground       | foreground-muted | foreground-muted | Helper and secondary text           |
| accent                 | primary-50       | #134E4A          | Hover rows and highlights           |
| accent-foreground      | primary-900      | #CCFBF1          | Text on the accent colour           |
| destructive            | #B91C1C          | #F87171          | Destructive actions, invalid fields |
| destructive-foreground | #FFFFFF          | #450A0A          | Text on the destructive colour      |
| border                 | border           | border           | Field and container borders         |
| input                  | border           | border           | Field border                        |
| ring                   | primary-600      | primary-500      | Focus ring                          |

### Status tokens

Statuses appear in the delinquency state, in the state of a complaint, and in the state
of a payment. Every status is always rendered with text, and with an icon where the
meaning is not obvious from the text alone.

| Status                  | Meaning          | Background | Text    | Border  | Contrast |
| ----------------------- | ---------------- | ---------- | ------- | ------- | -------- |
| status-al-dia           | Up to date       | #F0FDF4    | #15803D | #BBF7D0 | 5.0:1    |
| status-pagos-pendientes | Payments pending | #FFFBEB    | #B45309 | #FDE68A | 4.9:1    |
| status-moroso           | Delinquent       | #FEF2F2    | #B91C1C | #FECACA | 6.4:1    |
| status-info             | Information      | #EFF6FF    | #1D4ED8 | #BFDBFE | 6.7:1    |
| status-neutral          | Neutral state    | #F1F5F9    | #334155 | #CBD5E1 | 10.4:1   |

## Typography

The typeface is Inter, loaded through next/font so that no external request is made at
run time. Amounts use tabular figures so that columns of pesos line up.

| Token      | Size     | Line height | Weight | Used for                               |
| ---------- | -------- | ----------- | ------ | -------------------------------------- |
| display    | 2rem     | 2.5rem      | 700    | Empty states and short welcome screens |
| heading-1  | 1.5rem   | 2rem        | 650    | Page title                             |
| heading-2  | 1.25rem  | 1.75rem     | 600    | Section title                          |
| heading-3  | 1.125rem | 1.5rem      | 600    | Card title                             |
| body       | 1rem     | 1.5rem      | 400    | Body text                              |
| body-small | 0.875rem | 1.25rem     | 400    | Helper text, table content             |
| caption    | 0.75rem  | 1rem        | 500    | Labels and metadata                    |

Rules:

- A page has exactly one heading-1. Heading levels never skip a level.
- Body text is never below 1rem. Caption is only used for metadata, never for content
  a person has to read to complete a task.
- Amounts, dates and folios use tabular figures.
- Paragraphs are limited to about 75 characters per line.

## Spacing, radius, elevation and motion

| Token           | Value                              | Used for                                        |
| --------------- | ---------------------------------- | ----------------------------------------------- |
| space-1         | 4px                                | Gap between a label and its field               |
| space-2         | 8px                                | Gap between related elements                    |
| space-3         | 12px                               | Gap inside a compact component                  |
| space-4         | 16px                               | Default padding of cards and panels             |
| space-6         | 24px                               | Gap between form sections                       |
| space-8         | 32px                               | Padding of a page section                       |
| space-10        | 40px                               | Distance between a section and its closing line |
| space-12        | 48px                               | Padding of a major block                        |
| space-16        | 64px                               | Vertical padding of a section on a wide screen  |
| radius-sm       | 4px                                | Badges, small tags                              |
| radius-md       | 6px                                | Inputs and buttons                              |
| radius-lg       | 8px                                | Cards and panels                                |
| radius-xl       | 12px                               | Dialogs and sheets                              |
| radius-full     | 9999px                             | Avatars and pills                               |
| elevation-sm    | 0 1px 2px rgba(15, 23, 42, 0.06)   | Resting cards                                   |
| elevation-md    | 0 4px 12px rgba(15, 23, 42, 0.08)  | Hover and dropdowns                             |
| elevation-lg    | 0 12px 32px rgba(15, 23, 42, 0.12) | Dialogs and sheets                              |
| motion-fast     | 120ms                              | Hover and focus feedback                        |
| motion-base     | 200ms                              | Panels and menus                                |
| motion-slow     | 320ms                              | Sheets and dialogs                              |
| easing-standard | cubic-bezier(0.2, 0, 0, 1)         | Every transition                                |

- Every interactive element is at least 44 by 44 pixels when it is the only way to
  reach an action.
- Animation is reduced to zero when the operating system requests reduced motion.

## Layout

- Mobile first. The base layout is a single column with a bottom navigation of the four
  most used destinations for residents and committee members.
- Breakpoints: 640px (large phone), 768px (tablet), 1024px (laptop), 1280px (desktop).
- Content is limited to a readable width of 72 characters; wide screens use the extra
  room for tables, never for stretching text.
- Tables become stacked lists below 768px, and never scroll horizontally.

## Component inventory

Every component below is a shadcn/ui component owned by the repository, adapted to the
tokens of this document. States listed here are mandatory for each of them.

| Component                 | Source    | States                                                                |
| ------------------------- | --------- | --------------------------------------------------------------------- |
| Button                    | shadcn/ui | default, hover, focus-visible, active, disabled, loading, destructive |
| Input                     | shadcn/ui | default, hover, focus-visible, filled, invalid, disabled, read-only   |
| Textarea                  | shadcn/ui | default, focus-visible, filled, invalid, disabled                     |
| Label                     | shadcn/ui | default, required marker, disabled                                    |
| Select                    | shadcn/ui | default, open, focus-visible, selected, invalid, disabled             |
| Checkbox and radio        | shadcn/ui | default, hover, focus-visible, checked, indeterminate, disabled       |
| Form                      | shadcn/ui | pristine, invalid with field message, submitting, submitted           |
| Card                      | shadcn/ui | default, hover (when clickable), with header and footer               |
| Badge                     | shadcn/ui | neutral, and the status tokens of this document                       |
| Alert                     | shadcn/ui | info, success, warning, destructive                                   |
| Dialog and sheet          | shadcn/ui | opening, open, focus trap, closing                                    |
| Dropdown menu and popover | shadcn/ui | closed, open, focus-visible item, disabled item                       |
| Table                     | shadcn/ui | header, row, hover row, selected row, empty                           |
| Tabs                      | shadcn/ui | default, active, focus-visible, disabled                              |
| Toast                     | shadcn/ui | info, success, error, with an optional action                         |
| Tooltip                   | shadcn/ui | default, focus-visible trigger                                        |
| Separator                 | shadcn/ui | horizontal, vertical                                                  |
| Skeleton                  | shadcn/ui | loading placeholder that matches the final layout                     |
| Pagination                | shadcn/ui | default, current page, disabled arrows                                |
| Avatar                    | shadcn/ui | with initials, with image, fallback                                   |

### Product components built on the primitives

| Component                    | Purpose                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------- |
| Status badge                 | Shows a delinquency, complaint or payment status with text and colour                             |
| Money display                | Shows an amount in Mexican pesos with tabular figures                                             |
| Empty state                  | Explains what is missing and offers the action that fills the gap                                 |
| Private development switcher | Moves between the private developments of the person                                              |
| Role toggle                  | Moves between the roles of the person, with the active role visible                               |
| Section header               | Title, description and the primary action of a page section                                       |
| Data table with filters      | Lists streets, floors and future collections                                                      |
| Theme switch                 | Moves between the light and the dark theme, and announces the theme it applies                    |
| Brand icon                   | The mark of the product in the tab of the browser, drawn with the primary colour of this document |

### Primitives of the registration

These four primitives were written for the registration of the private developments
and they live in the repository, so that every state they declare here is really
implemented and not only described.

| Primitive | File                       | States it implements                                                                                                                                                                                                                                                                                                                                   |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Input     | components/ui/input.tsx    | default, hover, focus-visible, filled, invalid, disabled, read-only. The invalid state is carried by `aria-invalid`, so it is also announced. The height is the minimum of 44 pixels.                                                                                                                                                                  |
| Label     | components/ui/label.tsx    | default and the marker of the required field, which is a symbol and not only a colour, so that it is said in words too.                                                                                                                                                                                                                                |
| Checkbox  | components/ui/checkbox.tsx | default, hover, focus-visible, checked, indeterminate, disabled. It is the native element, so the keyboard, the screen reader and the form work without anything of ours in between. The indeterminate state is carried by `aria-checked`. The box measures 24 by 24 pixels, the minimum of the target size, and its label is part of the same target. |
| Dialog    | components/ui/dialog.tsx   | opening, open, the trap of the focus and the closing. It is the native dialog element opened with `showModal`, so the escape key and the return of the focus to the element that opened it are the ones of the browser and not of our code.                                                                                                            |

The notice of privacy opens in the dialog and the person returns to the form with
everything they had typed, because the dialog is a child of the form and it never
remounts it (FR-014). The kind of the private development is chosen with the
native control of the selection, with the same tokens of the field, so that the
form keeps the behaviour of the browser and does not lose the value the browser
fills in by itself (FR-003).

## Accessibility rules

- Contrast is measured with the tokens of this document; no text below 4.5:1, and no
  meaningful element below 3:1.
- The focus ring is 2 pixels of the ring colour with a 2 pixel offset, and it is never
  removed.
- Every interactive element is reachable with the keyboard, in the order it appears on
  the screen, and every menu and dialog traps the focus while it is open.
- Every field has a programmatic label; errors are announced and associated with their
  field.
- Statuses always carry text; colour is never the only signal.
- Images that carry information have descriptive alternative text; decorative images
  have empty alternative text.
- The interface remains usable at 200 percent zoom and at a width of 320 pixels.

## Language and formats in the interface

- All interface text is Mexican Spanish, taken from the content module of the feature
  that shows it, as in features/registration/content.ts.
- Amounts are shown in Mexican pesos with two decimals and a period as the decimal
  separator, for example 1,250.50 MXN.
- Dates are shown as day, month and year, for example 22 de diciembre de 2026.
- Times are shown in the time zone of the private development.
- Postal codes are shown as five digits without a separator.
- The product uses the local terms: Privada, Edificio departamental, Cuota, Recargo,
  Folio, Moroso, Pagos pendientes, Al día, Comité, Reglamento vecinal,
  Inconformidad, Reporte mensual.

## Print styles

Receipts, monthly reports and audit records are printed and filed, so they have their
own print rules:

- The header shows the logo, the header and the sub-header configured for the private
  development, and the footer with the folio and the moment of printing.
- Backgrounds are not printed; borders are kept so the structure stays readable in
  black and white.
- Amounts are printed with tabular figures and aligned to the right.
- A page break never separates a record from its header.
- The printed document states the private development, the period it covers and the
  folio of each receipt.

## How to change this document

1. Change the token or the rule in this document.
2. Apply it in the theme file and in the affected components.
3. Review the contrast of any new colour combination.
4. Open a pull request that changes both this document and the code, as required by
   principle VII.
