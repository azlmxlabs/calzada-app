# Design workflow

**Version**: 1.1.0 | **Date**: 2026-12-22

This document describes how the visual design of a feature is produced and reviewed in
Google Stitch, and how it stays synchronized with the design system of the project.

It is the operational companion of the design gate of the constitution. The constitution
states the rule; this document states the procedure.

## The rule, in one paragraph

When a specification is approved, its screens are generated in Google Stitch against the
approved design system and reviewed there, before the tasks are written and before any
interface code is written. The screens are a design artifact. The code is written by
hand in React with the components of the repository and the tokens of DESIGN.md.

## The canonical project

| What | Identifier |
|---|---|
| Canonical Stitch project | projects/13127366708622671628 |
| Link to the project | https://stitch.google.com/projects/13127366708622671628 |
| Design system derived from DESIGN.md | assets/b369ef3322164e7bae1875cc885b12c6 |
| Design system, light theme | assets/9754296032740939370 |
| Design system, dark theme | assets/9882918080460834351 |
| Design system file for Stitch | docs/design/DESIGN.stitch.md |
| Source of truth for the tokens | DESIGN.md |

Two earlier projects exist in the same account and are kept as reference only. Their
design systems are not synchronized with DESIGN.md, so they MUST NOT be used to review
the screens of a feature:

- projects/17752540001725832779, Calzada — Alta y operación · Etapa 0.
- projects/8319330784945533170, Calzada App: Administración Condominal.

## The screens of feature 001

| Screen | Device | Theme | Stitch screen | Artifact in the repository |
|---|---|---|---|---|
| Administración de la privada — Privada del Roble | Desktop | Light | screens/e9290e7b567c4ef9bb4222ec4040431d | docs/design/screens/02-administracion-de-la-privada |
| Administración de la privada — Privada del Roble (Móvil) | Mobile | Dark | screens/374f7807382e452bafffdc5623ab1dd0 | docs/design/screens/03-administracion-movil-tema-oscuro |
| Alta de nueva privada | Desktop | Light | screens/8a493d8306a74f53a006be0d67f3dae1 | docs/design/screens/04-alta-nueva-privada |

Each artifact folder holds the exported HTML and the screenshot, so the screen can be
reviewed without opening Stitch.

## The order of work

1. The specification is written and closed with /speckit-specify, as described in
   docs/workflow.md.
2. The screens are generated in Stitch, one per user story, using the template in
   screen-prompt-template.md and the design system of the project.
3. The screens are reviewed against the specification and against the accessibility
   rules: contrast, visible focus, a label for every field, and status never carried by
   colour alone.
4. The screens that fail the review are regenerated, and the reason is recorded in the
   task.
5. The tasks are written (see /speckit-tasks), and the implementation follows.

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
