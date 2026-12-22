# Checklist: Las dos acciones de la página pública

**Purpose**: Unit tests for the requirements of the registration and the sign-in while
the screens they point to do not exist: whether what the visitor sees, what pressing
them does, and how that is written is complete, unambiguous and verifiable.
**Created**: 2026-12-22
**Feature**: [spec.md](../spec.md)
**Depth**: Standard | **Audience**: reviewer of the pull request

## Ownership note

The markers of this checklist belong to the reviewer. A checked item means the
reviewer determined that the criterion of requirements quality is satisfied. It does
not mean that the implementation is done. This command generates the items and never
marks them.

## Requirement Completeness

- [ ] CHK001 - Are the two actions specified with their exact label in Mexican Spanish? [Completeness, Gap, Spec §FR-006]
- [ ] CHK002 - Is it specified in which places of the page the two actions appear, and whether they are always in the same place? [Completeness, Spec §FR-006]
- [ ] CHK003 - Is it specified that the actions are visible in the first screen, without scrolling? [Completeness, Spec §SC-001]
- [ ] CHK004 - Is it specified that the registration is the primary action and the sign-in the secondary one, and that the order of the focus follows it? [Completeness, Consistency, Spec §FR-006]
- [ ] CHK005 - Is the behaviour of the actions specified for the keyboard alone, including the keys that press them? [Completeness, Spec §FR-023]
- [ ] CHK006 - Is it specified that pressing the actions changes nothing at all: no page, no request, no dialog and no content? [Completeness, Spec §FR-023]
- [ ] CHK007 - Is it specified what happens to the focus of the visitor after pressing an action? [Completeness, Gap]
- [ ] CHK008 - Is it specified that the page explains that the person who registers becomes the first administrator of the private development? [Completeness, Spec §FR-006]

## Requirement Clarity

- [ ] CHK009 - Is it clear from the requirements alone that the actions are pressed and nothing happens, and is that stated in a way that a reviewer cannot read as a missing behaviour? [Clarity, Spec §FR-023]
- [ ] CHK010 - Is the difference between the two actions clear to a visitor who has never seen the product? [Clarity, Spec §FR-006]
- [ ] CHK011 - Is it specified that the actions do not ask the visitor for anything, so that no field appears when they are pressed? [Clarity, Spec §FR-023]
- [ ] CHK012 - Is the wording of the explanation of what happens after the registration specified, so that it does not promise a screen that does not exist yet? [Clarity, Spec §FR-006, Spec §FR-023]

## Requirement Consistency

- [ ] CHK013 - Are the requirement that the actions look like the other actions of the page and the requirement that they lead nowhere consistent with each other? [Consistency, Spec §FR-023]
- [ ] CHK014 - Is the behaviour of the actions consistent with the rule that the page asks for no personal data before the registration? [Consistency, Spec §FR-007]
- [ ] CHK015 - Are the actions consistent with the requirement that the same content and the same actions are shown to a visitor who asks for less movement? [Consistency, Spec §FR-018, Spec §SC-007]
- [ ] CHK016 - Is the decision about the actions consistent with the assumption that the registration and the sign-in are separate specifications that are still to be written? [Consistency, Spec §Assumptions]

## Acceptance Criteria Quality

- [ ] CHK017 - Can the outcome of SC-003 be measured by a reviewer who presses both actions and checks that nothing happens? [Measurability, Spec §SC-003]
- [ ] CHK018 - Is the outcome of SC-003 defined for both the header and the closing block? [Clarity, Spec §SC-003]

## Scenario Coverage

- [ ] CHK019 - Are the requirements specified for a visitor who presses the action with the keyboard? [Coverage, Spec §FR-023]
- [ ] CHK020 - Are the requirements specified for a visitor who presses the action repeatedly? [Coverage, Gap]
- [ ] CHK021 - Are the requirements specified for a visitor who presses the action and then presses the back button of the browser? [Coverage, Gap]
- [ ] CHK022 - Are the requirements specified for a visitor who reaches the page with the two actions already focused by the browser? [Coverage, Gap]

## Edge Case Coverage

- [ ] CHK023 - Is the behaviour specified for a visitor who presses the action while the clip of the header is playing? [Edge Case, Gap]
- [ ] CHK024 - Is the behaviour specified for a visitor who presses the action with the page in the dark theme? [Edge Case, Gap, Spec §FR-021]
- [ ] CHK025 - Is the behaviour specified for the printed version of the page, where the actions are present but nothing can be pressed? [Edge Case, Gap, Spec §FR-019]

## Dependencies & Assumptions

- [ ] CHK026 - Is the dependency on the specifications of the registration and the sign-in stated, and is it said what changes in these requirements when those screens exist? [Dependency, Spec §Assumptions]
- [ ] CHK027 - Is the risk that a visitor reads the page as broken recorded, with the reason the risk is accepted? [Assumption, Spec §Clarifications]

## Notes

- The items of this checklist test the requirements of the actions, not the behaviour
  of the implementation. The journeys that verify the page belong to the quickstart.
- /speckit-implement reads the state of the checklist but does not modify the markers.
