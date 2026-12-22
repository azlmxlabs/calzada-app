# Checklist: Contenido y claridad de la página pública

**Purpose**: Unit tests for the requirements of the content of the landing page: what the
page says, how clearly it says it, and whether the words it uses are the words the
project uses.
**Created**: 2026-12-22
**Feature**: [spec.md](../spec.md)
**Depth**: Standard | **Audience**: reviewer of the pull request

## Ownership note

The markers of this checklist belong to the reviewer. A checked item means the
reviewer determined that the criterion of requirements quality is satisfied. It does
not mean that the implementation is done. This command generates the items and never
marks them.

## Requirement Completeness

- [ ] CHK001 - Are the sections of the page specified, with their order and their purpose? [Completeness, Spec §Context and boundaries]
- [ ] CHK002 - Is the headline and the supporting text of the header specified, or is their wording left entirely to the implementation? [Clarity, Spec §FR-002]
- [ ] CHK003 - Are the three groups the product serves specified, with the features that belong to each one? [Completeness, Spec §FR-003, Spec §FR-004]
- [ ] CHK004 - Is the criterion that decides which features are shown specified, so that two people would curate the same list? [Clarity, Spec §FR-004]
- [ ] CHK005 - Is the number of features per group specified, and is it said which number it is? [Clarity, Gap, Spec §FR-004]
- [ ] CHK006 - Is the requirement that every feature shown is a real capability of the product stated together with the way that is verified? [Measurability, Spec §FR-020]
- [ ] CHK007 - Are the two statements of the promise of the page specified as text that the visitor reads: the isolation between private developments, and the fact that the product shows more than the page does? [Completeness, Spec §FR-005, Spec §FR-020]
- [ ] CHK008 - Is it specified whether the supporting text of the header states who the product serves, and in which words? [Clarity, Spec §FR-003]
- [ ] CHK009 - Are the domain terms the page may use listed, with the Spanish label that each one takes in the interface? [Completeness, Gap]
- [ ] CHK010 - Is the length of the headline and of the supporting text specified, so that they fit without scrolling? [Clarity, Gap, Spec §SC-001]

## Requirement Clarity

- [ ] CHK011 - Is the register of the text specified for every string of the page, and is it said whether the visitor is addressed as tú or as usted? [Clarity, Spec §FR-015]
- [ ] CHK012 - Is it specified that the page carries no internal jargon and no unexplained abbreviation of the product? [Clarity, Spec §FR-015]
- [ ] CHK013 - Is it specified that the page never asks the visitor for personal data, and that no field of any kind appears before the registration? [Clarity, Spec §FR-007, Spec §FR-016]

## Requirement Consistency

- [ ] CHK014 - Are the names of the product and of the roles consistent between the headline, the features and the closing block? [Consistency]
- [ ] CHK015 - Is the promise of the page consistent with the isolation rule of the constitution, so that the page does not promise more than the product keeps? [Consistency, Spec §FR-005]
- [ ] CHK016 - Are the Spanish labels of the domain vocabulary used exactly as the constitution writes them, with no translation of an English term that has a local expression? [Consistency, Spec §FR-015]
- [ ] CHK017 - Is the requirement that the page names the three groups consistent with the requirement that the curated features are grouped by them? [Consistency, Spec §FR-003, Spec §FR-004]

## Acceptance Criteria Quality

- [ ] CHK018 - Can the ninety percent of the first-time visitors of SC-001 be measured with a method a reviewer can repeat? [Measurability, Spec §SC-001]
- [ ] CHK019 - Is the ninety percent of SC-002 defined with the same method as the one of SC-001, so that both are comparable? [Consistency, Spec §SC-001, Spec §SC-002]
- [ ] CHK020 - Is it specified what the visitor must be able to say for the outcome of SC-002 to count as met? [Clarity, Spec §SC-002]
- [ ] CHK021 - Is it specified that the movement is turned off while SC-001 is measured, so that the outcome does not depend on the animation? [Clarity, Spec §SC-001, Spec §FR-009]

## Scenario Coverage

- [ ] CHK022 - Are the requirements specified for a visitor who arrives with a screen reader, and for a visitor who arrives with the keyboard only? [Coverage]
- [ ] CHK023 - Is the behaviour specified for a visitor who lands on a section of the page through a link? [Coverage, Spec §FR-018]
- [ ] CHK024 - Is the behaviour specified for a visitor whose browser does not support the features the page uses, or is that case excluded explicitly? [Coverage, Gap]
- [ ] CHK025 - Are the requirements specified for a page that is printed, including the sections that carry the movement and the clip? [Coverage, Spec §FR-019]

## Edge Case Coverage

- [ ] CHK026 - Is the behaviour specified for a title or a description that is longer than the one the layout expects? [Edge Case, Gap]
- [ ] CHK027 - Is the behaviour specified for the page that has no features yet, or is that case explicitly out of scope? [Edge Case, Gap]
- [ ] CHK028 - Is the behaviour specified for a visitor who has stored a theme that is not one of the two themes of the design system? [Edge Case, Gap, Spec §FR-021]

## Dependencies & Assumptions

- [ ] CHK029 - Is the dependency on the specification of the registration stated as a dependency, with the consequence of it not being ready? [Dependency, Spec §Assumptions]
- [ ] CHK030 - Is the address where the page is published stated as an assumption of the operating company and not as a requirement of the feature? [Assumption, Spec §Assumptions]

## Notes

- The items of this checklist test the requirements of the content, not the behaviour of
  the implementation. The journeys that verify the page belong to the quickstart.
- /speckit-implement reads the state of the checklist but does not modify the markers.
