# Design workflow

**Version**: 1.2.0 | **Date**: 2026-12-22

This document describes how the visual design of a feature is produced and reviewed in
Google Stitch, and how it stays synchronized with the design system of the project.

It is the operational companion of the design gate of the constitution. The constitution
states the rule; this document states the procedure.

## The rule, in one paragraph

When a specification is approved, the plan, the checklists and the tasks are written, and
the analysis confirms that they agree. Then its screens are generated in Google Stitch
against the approved design system and reviewed there, before any interface code is
written. The screens are a design artifact. The code is written by hand in React with
the components of the repository and the tokens of DESIGN.md.

This is the order that the constitution v1.9.0 fixes: the tasks are written before the
screens, so a task never depends on the identifier of a screen. A task that needs a
visual decision states what the screen must show, and the screen is the reference of
that decision.

## The canonical project

| What                                 | Identifier                                              |
| ------------------------------------ | ------------------------------------------------------- |
| Canonical Stitch project             | projects/13127366708622671628                           |
| Link to the project                  | https://stitch.google.com/projects/13127366708622671628 |
| Design system derived from DESIGN.md | assets/b369ef3322164e7bae1875cc885b12c6                 |
| Design system, light theme           | assets/9754296032740939370                              |
| Design system, dark theme            | assets/9882918080460834351                              |
| Design system file for Stitch        | docs/design/DESIGN.stitch.md                            |
| Source of truth for the tokens       | DESIGN.md                                               |

Two earlier projects exist in the same account and are kept as reference only. Their
design systems are not synchronized with DESIGN.md, so they MUST NOT be used to review
the screens of a feature:

- projects/17752540001725832779, Calzada — Alta y operación · Etapa 0.
- projects/8319330784945533170, Calzada App: Administración Condominal.

## The screens of feature 001

Feature 001 is the public landing page of Calzada App.

| Screen                                   | Device  | Theme | Stitch screen                            | Artifact in the repository                                  |
| ---------------------------------------- | ------- | ----- | ---------------------------------------- | ----------------------------------------------------------- |
| Encabezado público — Calzada App         | Desktop | Light | screens/cabb1d9c8e4a4a618d6b47b8fbf29ed3 | docs/design/screens/01-encabezado-publico-tema-claro        |
| Encabezado público — Calzada App (Móvil) | Mobile  | Dark  | screens/73f52225160c4c5b95c47954e8be7ac0 | docs/design/screens/02-encabezado-publico-movil-tema-oscuro |
| Funciones — Calzada App                  | Desktop | Light | screens/6608286b17d243e5ba60a38449e2bbb9 | docs/design/screens/03-funciones-publico-tema-claro         |
| Cierre público — Calzada App (Móvil)     | Mobile  | Dark  | screens/a1cf3641661649f3a34753c20006105a | docs/design/screens/04-cierre-publico-movil-tema-oscuro     |

Each screen keeps the exported HTML and the screenshot, so it can be reviewed without
opening Stitch.

Two of the four screens were rejected by the review and regenerated, and the reason is
recorded in the task record:

- The mobile header showed "Tema oscuro" in the switch while it was already in the dark
  theme. The switch states the action it performs, so it was regenerated with "Tema
  claro".
- The features screen carried a footer with the links "Privacidad", "Términos" and
  "Contacto". The page has no way to contact the company and the legal pages are out
  of scope, so the footer was regenerated with only the copyright line and "Hecho en
  México".

The screens of the previous feature 001, the registration of a private development, no
longer belong to any specification and were removed from the repository. They remain in
the history of the repository.

## The screens of feature 002

Feature 002 is the public registration of a private development.

| Screen                                     | Device  | Theme | Stitch screen                            | Artifact in the repository                                     |
| ------------------------------------------ | ------- | ----- | ---------------------------------------- | -------------------------------------------------------------- |
| Registro de privada — Calzada App          | Desktop | Light | screens/8f4d3d3f99804b7ba60f4f5b6dbbaa79 | docs/design/screens/05-registro-de-privada-tema-claro          |
| Registro de privada — Calzada App (Móvil)  | Mobile  | Dark  | screens/140ddb198c224182974e895602a1f386 | docs/design/screens/06-registro-de-privada-movil-tema-oscuro   |
| Aviso de privacidad completo — Calzada App | Desktop | Light | screens/13290fd445a14181b26f244b1a4da2e9 | docs/design/screens/07-aviso-de-privacidad-completo-tema-claro |
| Confirmación del correo — Calzada App      | Desktop | Light | screens/1d7ceceee10d4a32b55233f4a537d177 | docs/design/screens/08-confirmacion-del-correo-tema-claro      |

Each screen keeps the exported HTML and the screenshot, so it can be reviewed without
opening Stitch.

### The screens that the review rejected

Two screens were rejected and regenerated, and the reason is recorded here and in the
task record:

- The confirmation screen carried a footer with the links "Privacidad", "Términos" and
  "Contacto", and a copyright line. The legal pages are out of the scope of the
  feature and the company has no way to be contacted, so the screen was regenerated
  without a footer.
- The dialog of the complete privacy notice showed that same footer behind the
  dialog, in the registration page that it covers. It was regenerated for the same
  reason.

The rejected screens stay in the project of Stitch with the label "Descartada —" and
hidden, so that they are not reviewed again by mistake.

### The screens that were cleaned from the project

The project also carried the screens of the exploration that never became a
specification —the old "Alta de nueva privada" and "Administración de la privada —
Privada del Roble"— and the duplicates of the screens of the feature 001. They were
hidden and labelled "Descartada —", because the project is the place where the
review of a feature happens and it must show only what is alive.

### One observation that was not a rejection

The mobile screen of the registration carries a button that shows the password. The
specification does not ask for it, but it does not ask for any data either, and it is
a common affordance. The implementation decides whether it is kept, and the decision
belongs to the task of the field of the password.

## The order of work

1. The specification is written and closed with /speckit-specify, and the plan, the
   checklists and the tasks are written, as described in docs/workflow.md.
2. The analysis confirms that the specification, the plan and the tasks agree.
3. The screens are generated in Stitch, one per user story, using the template in
   screen-prompt-template.md and the design system of the project.
4. The screens are reviewed against the specification and against the accessibility
   rules: contrast, visible focus, a label for every field, and status never carried by
   colour alone.
5. The screens that fail the review are regenerated, and the reason is recorded in the
   task.
6. The reviewed screens are brought into the repository as artifacts, and the
   implementation follows.

## How the screens are generated

Each screen is generated with the tool generate_screen_from_text, always with the
design system of the project so that every feature is reviewed under the same visual
language. The prompt always states four things, in this order:

1. The screen and the user it belongs to.
2. The context of use, in one or two sentences.
3. The design tokens that apply, with their colour values.
4. The structure of the screen, element by element, with the exact text in Mexican
   Spanish.

## Synchronizing DESIGN.md with the design system of Stitch

When the tokens change, the change is applied in both places in the same task:

- The project file DESIGN.md is the source of truth for the tokens and the components.
- The file docs/design/DESIGN.stitch.md is the version Stitch understands, written in
  descriptive language with the colour values.
- The design systems of Stitch, light and dark, are updated with the same values.

The procedure with the Stitch tools:

1. Upload the updated file with upload_design_md, which returns a screen instance.
2. Derive the design system from it with create_design_system_from_design_md.
3. Update the light and the dark systems with update_design_system, keeping the exact
   colour values of DESIGN.md.

## Bringing the screens back into the repository

The screenshots and the exported HTML are review artifacts. To keep them with the
feature:

1. List the screens of the project with list_screens.
2. Read each screen with get_screen to obtain the name of its screenshot and of its
   exported HTML.
3. Download them with download_file.

A practical detail that has been observed: a screen generated most recently may not
appear in list_screens, and its exported file may keep the previous content, until the
project has been opened once in the Stitch web interface. When that happens, the file
names and the new content become available.

## What is never done

- The HTML exported by Stitch is never committed as production code.
- A screen is never programmed before it has been reviewed.
- A colour, a spacing value or a radius that is not in DESIGN.md is never introduced,
  in Stitch or in the code.
- A task never depends on the identifier of a screen, because the tasks are written
  before the screens.
