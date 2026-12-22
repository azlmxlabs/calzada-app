# Checklist: Accesibilidad de la página pública

**Purpose**: Unit tests for the requirements of accessibility of the landing page:
whether every requirement of access, of focus, of contrast, of zoom and of the printed
version is written clearly enough to be implemented and verified.
**Created**: 2026-12-22
**Feature**: [spec.md](../spec.md)
**Depth**: Standard | **Audience**: reviewer of the pull request

## Ownership note

The markers of this checklist belong to the reviewer. A checked item means the
reviewer determined that the criterion of requirements quality is satisfied. It does
not mean that the implementation is done. This command generates the items and never
marks them.

## Requirement Completeness

- [ ] CHK001 - Is the keyboard path of the page specified, element by element, so that the order of the focus is not a matter of interpretation? [Completeness, Spec §FR-013]
- [ ] CHK002 - Is the visible focus specified, with the token that draws it and with the rule that it is never obscured? [Completeness, Spec §FR-013, Spec §FR-023]
- [ ] CHK003 - Is the contrast specified for the text of the page in both themes, and for the text that sits on a coloured surface? [Completeness, Spec §FR-021]
- [ ] CHK004 - Is the rule that the page shows exactly one heading of first level, and that no level is skipped, written as a requirement of the page? [Completeness, Gap, Spec §FR-015]
- [ ] CHK005 - Is the alternative text of the clip specified in terms of what it describes, and not only as a technical field? [Completeness, Spec §FR-012]
- [ ] CHK006 - Is the alternative text of every icon specified, including the decorative ones? [Completeness, Gap, Spec §FR-012]
- [ ] CHK007 - Is the minimum size of the actions specified, given that the action is the only way to reach the next step? [Completeness, Gap]

## Requirement Clarity

- [ ] CHK008 - Is "usable at 200 percent zoom" specified as a requirement that can be checked, and is the viewport of 320 pixels stated next to it? [Clarity, Spec §FR-014]
- [ ] CHK009 - Is "without sideways scrolling of the main content" specified, and is it said which content is the main content? [Clarity, Spec §FR-014]
- [ ] CHK010 - Is "the automated accessibility check with no serious or critical violations" specified together with the tool that runs it, so that the result is reproducible? [Clarity, Spec §FR-013]
- [ ] CHK011 - Is the requirement of a manual verification with the keyboard stated, with what it covers and where it is recorded? [Clarity, Gap]
- [ ] CHK012 - Is it specified that no meaning is carried by colour alone, given that the page shows no status? [Clarity, Spec §FR-013]

## Requirement Consistency

- [ ] CHK013 - Are the focus requirements of the two actions of the page consistent with the focus requirement of every other interactive element? [Consistency, Spec §FR-023]
- [ ] CHK014 - Is the requirement of the printed version consistent with the requirement of the movement being zero when the operating system asks for it? [Consistency, Spec §FR-019, Spec §FR-009]
- [ ] CHK015 - Are the contrast requirements of the page consistent with the contrast recorded for the tokens in the design system, in both themes? [Consistency, Spec §FR-021]

## Acceptance Criteria Quality

- [ ] CHK016 - Can the score of 100 of accessibility of the constitution be measured with the same tool the pipeline runs? [Measurability, Spec §SC-005]
- [ ] CHK017 - Is the outcome of SC-005 defined for the two themes, so that a page that passes in one theme and fails in the other does not pass? [Clarity, Spec §SC-005]
- [ ] CHK018 - Is the manual keyboard verification specified with the result that is expected, so that the reviewer can tell a pass from a fail? [Measurability, Gap]

## Scenario Coverage

- [ ] CHK019 - Are the requirements specified for a visitor who uses the page with a screen reader only? [Coverage]
- [ ] CHK020 - Are the requirements specified for a visitor who zooms the browser and then navigates with the keyboard? [Coverage]
- [ ] CHK021 - Are the requirements specified for the printed version of a page that shows the clip? [Coverage, Spec §FR-019]
- [ ] CHK022 - Is the requirement specified for a page whose movement is turned off, that the focus order does not change? [Coverage, Gap, Spec §FR-009]

## Edge Case Coverage

- [ ] CHK023 - Is the behaviour specified for a long Spanish text that does not fit the layout of a card? [Edge Case, Gap]
- [ ] CHK024 - Is the behaviour specified when the clip cannot be played at all, beyond the still image? [Edge Case, Spec §FR-010]
- [ ] CHK025 - Is the requirement specified for the case in which the visitor has no JavaScript, and is it said that the page stays complete? [Edge Case, Gap]

## Dependencies & Assumptions

- [ ] CHK026 - Is the dependency of the accessibility requirements on the tokens of the design system stated, in both themes? [Dependency, Spec §FR-021]
- [ ] CHK027 - Is the assumption that the automated scan covers the whole page stated, including the sections that are below the fold? [Assumption, Gap]

## Notes

- The items of this checklist test the requirements of accessibility, not the behaviour
  of the implementation. The journeys that verify the page belong to the quickstart.
- /speckit-implement reads the state of the checklist but does not modify the markers.
