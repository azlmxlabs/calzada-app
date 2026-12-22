# Design review: Public Landing Page

**Feature**: 001 — Public Landing Page
**Gate**: Design before implementation (constitution v1.9.0)
**Date**: 2026-12-22
**Reviewer**: the author of the change (single contributor, as the constitution requires)

## What was reviewed

The screens of the feature were generated in the canonical Stitch project
(`projects/13127366708622671628`) against the design system synchronized with
DESIGN.md, with the prompt template of `docs/design/screen-prompt-template.md`, after
the analysis of the specification, the plan and the tasks and before any interface
code was written.

| Screen                                   | Device  | Theme | Stitch screen                            | Artifact                                                    |
| ---------------------------------------- | ------- | ----- | ---------------------------------------- | ----------------------------------------------------------- |
| Encabezado público — Calzada App         | Desktop | Light | screens/cabb1d9c8e4a4a618d6b47b8fbf29ed3 | docs/design/screens/01-encabezado-publico-tema-claro        |
| Encabezado público — Calzada App (Móvil) | Mobile  | Dark  | screens/73f52225160c4c5b95c47954e8be7ac0 | docs/design/screens/02-encabezado-publico-movil-tema-oscuro |
| Funciones — Calzada App                  | Desktop | Light | screens/6608286b17d243e5ba60a38449e2bbb9 | docs/design/screens/03-funciones-publico-tema-claro         |
| Cierre público — Calzada App (Móvil)     | Mobile  | Dark  | screens/a1cf3641661649f3a34753c20006105a | docs/design/screens/04-cierre-publico-movil-tema-oscuro     |

## The checks that were made on each screen

- The contrast of the text of the page in the theme of the screen, against the palette
  of DESIGN.md.
- The visible focus of every element that the person can reach.
- The label of every element, including the alternative text of the clip and the label
  of the control that pauses it.
- That no meaning is carried by colour alone.
- That the order of the focus is logical and that every action can be reached with the
  keyboard alone.
- That the screen shows no information of any private development and no data of any
  person, and no screen of the product.
- That the screen asks for nothing: no field, no form, no checkbox.
- That the page can be read without scrolling in the first screen.

## The screens that were rejected, and the reason

### Encabezado público (móvil, tema oscuro)

**Rejected**: the theme switch of the top bar said "Tema oscuro" while the screen was
already in the dark theme. The switch states the action the person can perform, and in
the dark theme that action is to pass to the light theme.

**Regenerated** with the switch reading "Tema claro", with the same icon, in the same
position and with the same style. Nothing else changed. The result is the screen
`73f52225160c4c5b95c47954e8be7ac0`.

### Funciones (desktop, tema claro)

**Rejected for two reasons**:

1. The footer carried the links "Privacidad", "Términos" and "Contacto". FR-007
   forbids the page to offer any way to contact the company, and the Out of Scope
   section puts the legal pages and the contact out of this feature. A link named
   "Contacto" is a way to contact the company.
2. The highlighted band with the two promises had the second statement aligned to the
   right and broken in an uneven way, which broke the reading order of the band.

**Regenerated** with a footer that carries only "© 2026 Calzada App" and "Hecho en
México", and with the two promises in two equal columns, both aligned to the left,
with the shield icon only on the first one. Nothing else changed. The result is the
screen `6608286b17d243e5ba60a38449e2bbb9`.

## What the implementation must respect

- The tokens of DESIGN.md are the only source of the visual style. No colour, spacing
  or radius of the screens is written in the code.
- The exported HTML of Stitch is not production code. The implementation is written by
  hand in React, with the components of the repository.
- The two actions are rendered as real buttons that lead nowhere and ask for nothing.
  They look exactly like the ones of the screens.
- The clip of the header is abstract, silent, in loop, and it has the visible control
  "Pausar el clip" that the screens show.
- The page shows the copy of the screens as the starting point of the content, and the
  content of the page is written in one place, in Mexican Spanish.
- The screens do not depend on the tasks, and no task depends on the identifier of a
  screen.

## Notes

- The screens of the previous feature 001, the registration of a private development,
  no longer belong to any specification and were removed from the repository in the
  same change that brought these screens in. They remain in the history of the
  repository.
- The record of the review of the implementation, against the quality gates, is the
  review record of the pull request of the implementation.
