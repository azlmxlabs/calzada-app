# Checklist: Rendimiento, privacidad y datos de la página pública

**Purpose**: Unit tests for the requirements of performance, of privacy and of the
absence of data in the landing page: whether the budgets, the exclusions and the
guarantees are written with enough precision to be implemented and to be verified.
**Created**: 2026-12-22
**Feature**: [spec.md](../spec.md)
**Depth**: Standard | **Audience**: reviewer of the pull request

## Ownership note

The markers of this checklist belong to the reviewer. A checked item means the
reviewer determined that the criterion of requirements quality is satisfied. It does
not mean that the implementation is done. This command generates the items and never
marks them.

## Requirement Completeness

- [ ] CHK001 - Are the performance budgets of the page specified with the metric, the value and the condition of measurement? [Completeness, Spec §FR-017]
- [ ] CHK002 - Is it specified on which build the budgets are measured, so that a measurement of the development server is not taken as the measurement? [Completeness, Gap, Spec §FR-017]
- [ ] CHK003 - Is the condition of the measurement specified, including the throttling that is applied to a mobile connection? [Completeness, Spec §FR-017]
- [ ] CHK004 - Is it specified that the page loads no third-party script, and no tracker of any kind? [Completeness, Spec §FR-007]
- [ ] CHK005 - Is it specified that the page sets no cookie and asks for nothing before the visitor decides to register? [Completeness, Spec §FR-007]
- [ ] CHK006 - Is it specified that the page shows no information of any private development and no data of any person, and how that is verified? [Completeness, Measurability, Spec §FR-016]
- [ ] CHK007 - Is the absence of an account on the page specified as a requirement, and not only as a fact of the moment? [Completeness, Spec §FR-001]
- [ ] CHK008 - Is the requirement of the printed version specified with what it keeps and what it drops? [Completeness, Spec §FR-019]

## Requirement Clarity

- [ ] CHK009 - Is "the page reaches the performance budgets of the project" tied to the budgets of the constitution, so that there is a single source for the numbers? [Clarity, Spec §FR-017]
- [ ] CHK010 - Is "no data of any person" defined in the terms of what the page may show, so that a reviewer can tell what counts as data? [Clarity, Spec §FR-016]
- [ ] CHK011 - Is the scope of the no-tracking requirement stated, including the tools of the build and the tools of the measurement? [Clarity, Gap]
- [ ] CHK012 - Is the weight of the clip specified as a budget, so that the size of the media is a decision and not an accident? [Clarity, Gap, Spec §FR-017]

## Requirement Consistency

- [ ] CHK013 - Are the privacy requirements consistent with the decision that the page publishes no API and calls no service? [Consistency, Spec §FR-007, Spec §FR-016]
- [ ] CHK014 - Are the performance requirements consistent with the requirement that the page carries no third-party script? [Consistency, Spec §FR-017]
- [ ] CHK015 - Is the requirement that the page is readable without an account consistent with the requirement that the page asks for no personal data? [Consistency, Spec §FR-001, Spec §FR-007]

## Acceptance Criteria Quality

- [ ] CHK016 - Can the outcome of SC-009 be measured by a repeatable command that produces the numbers of the budgets? [Measurability, Spec §SC-009]
- [ ] CHK017 - Can the outcome of SC-008 be verified by an automated check, and is the check named? [Measurability, Spec §SC-008]
- [ ] CHK018 - Is the outcome of SC-008 defined for the markup and for the resources the page loads, and not only for what is visible? [Clarity, Spec §SC-008]

## Scenario Coverage

- [ ] CHK019 - Are the requirements specified for a visitor who arrives on a cellular connection with a weak signal? [Coverage, Spec §FR-017]
- [ ] CHK020 - Are the requirements specified for a visitor who prints the page, including the case where the printer has no colour? [Coverage, Gap, Spec §FR-019]
- [ ] CHK021 - Are the requirements specified for the case in which the browser of the visitor has JavaScript turned off? [Coverage, Gap]

## Edge Case Coverage

- [ ] CHK022 - Is the behaviour specified when the font of the page does not load, so that the text is still readable? [Edge Case, Gap]
- [ ] CHK023 - Is the behaviour specified when the still image of the clip does not load? [Edge Case, Gap]
- [ ] CHK024 - Is the behaviour specified for a very narrow screen where the actions of the header no longer fit side by side? [Edge Case, Gap, Spec §FR-014]

## Dependencies & Assumptions

- [ ] CHK025 - Is the dependency of the budgets on the tool of the measurement and on the pipeline stated? [Dependency, Spec §FR-017]
- [ ] CHK026 - Is the assumption that the free tier of the hosting is enough for the traffic of a public page stated? [Assumption, Gap]

## Notes

- The items of this checklist test the requirements of performance and of privacy, not
  the behaviour of the implementation. The journeys that verify the page belong to the
  quickstart.
- /speckit-implement reads the state of the checklist but does not modify the markers.
