# Checklist: Movimiento y clip del encabezado

**Purpose**: Unit tests for the requirements of the movement of the page and of the
clip of the header: whether the rules about the motion, about the playback, about the
fallback and about the preference of the operating system are complete and unambiguous.
**Created**: 2026-12-22
**Feature**: [spec.md](../spec.md)
**Depth**: Standard | **Audience**: reviewer of the pull request

## Ownership note

The markers of this checklist belong to the reviewer. A checked item means the
reviewer determined that the criterion of requirements quality is satisfied. It does
not mean that the implementation is done. This command generates the items and never
marks them.

## Requirement Completeness

- [ ] CHK001 - Is the duration of the movement specified for each animated element, and is it said which token of the design system carries it? [Completeness, Spec §FR-009]
- [ ] CHK002 - Is it specified which movements exist at all, so that a page does not grow animations that nobody decided on? [Completeness, Spec §FR-009]
- [ ] CHK003 - Is the requirement that the movement stops after a maximum time without the visitor being able to stop it written in a way that can be checked? [Clarity, Spec §FR-009]
- [ ] CHK004 - Is the rule that the movement never flashes specified with the threshold that is used to judge it? [Clarity, Gap, Spec §FR-009]
- [ ] CHK005 - Is the content of the clip specified in terms of what it may show and what it may never show? [Completeness, Spec §FR-010]
- [ ] CHK006 - Is the fallback of the clip specified: which still image, and what happens while the clip is not playing? [Completeness, Spec §FR-010]
- [ ] CHK007 - Is the moment at which the clip starts specified, and is it said that it never starts on its own? [Completeness, Spec §FR-011]
- [ ] CHK008 - Is the requirement that the clip has no sound specified in the terms of the file and of the element, and not only as an intention? [Clarity, Spec §FR-010, Spec §FR-011]
- [ ] CHK009 - Is the requirement that the clip is never the only way to understand the page specified, with the way it is verified? [Measurability, Spec §FR-010]

## Requirement Clarity

- [ ] CHK010 - Is "the movement is decoration" stated as a rule that can be applied, and is it said what carries information and what does not? [Clarity, Spec §FR-009]
- [ ] CHK011 - Is the preference of the operating system named exactly, and is the behaviour of the page in each of its two states specified? [Clarity, Spec §FR-009]
- [ ] CHK012 - Is the length of the clip specified, and is it said which maximum it may not exceed? [Clarity, Gap, Spec §FR-017]
- [ ] CHK013 - Is the format of the clip and the compatibility it needs specified, so that the budget is not paid with a broken clip? [Clarity, Gap]

## Requirement Consistency

- [ ] CHK014 - Are the rules of the movement and the rule that the page is complete without it consistent, so that no content is only reachable through the movement? [Consistency, Spec §FR-008]
- [ ] CHK015 - Is the rule that the clip does not start on its own consistent with the rule that the page shows the visitor something in the first seconds? [Consistency, Spec §FR-011, Spec §SC-001]
- [ ] CHK016 - Are the rules of the motion consistent with the motion tokens of the design system, instead of introducing a duration that is not in it? [Consistency, Spec §FR-009]

## Acceptance Criteria Quality

- [ ] CHK017 - Can the outcome that the page shows the same content and the same actions to a visitor who asks for less movement be measured by a reviewer who repeats it? [Measurability, Spec §SC-007]
- [ ] CHK018 - Is the outcome of SC-007 defined for the clip as well as for the transitions? [Clarity, Spec §SC-007]

## Scenario Coverage

- [ ] CHK019 - Are the requirements specified for a visitor whose device cannot play the clip? [Coverage, Spec §FR-010]
- [ ] CHK020 - Are the requirements specified for a visitor who has the movement turned off and who never interacts with the page? [Coverage, Spec §FR-011]
- [ ] CHK021 - Are the requirements specified for a visitor who arrives through a link to a section of the page, where the movement of the arrival is in question? [Coverage, Gap, Spec §FR-018]

## Edge Case Coverage

- [ ] CHK022 - Is the behaviour specified when the clip takes long to load, so that the still image is what the visitor sees while it loads? [Edge Case, Gap]
- [ ] CHK023 - Is the behaviour specified when the visitor switches the theme while the clip is playing? [Edge Case, Gap]
- [ ] CHK024 - Is the behaviour specified for a visitor who leaves the page and comes back, with the clip in the state it was left? [Edge Case, Gap]

## Dependencies & Assumptions

- [ ] CHK025 - Is the dependency on the still image being produced and committed stated, together with the one of the clip? [Dependency, Gap]
- [ ] CHK026 - Is the assumption that the clip is made for this product and shows no real private development stated as an assumption? [Assumption, Spec §Assumptions]

## Notes

- The items of this checklist test the requirements of the movement, not the behaviour
  of the implementation. The journeys that verify the page belong to the quickstart.
- /speckit-implement reads the state of the checklist but does not modify the markers.
