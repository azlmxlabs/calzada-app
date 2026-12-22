# Specification Analysis Report: Public Landing Page

**Command**: `/speckit-analyze`
**Date**: 2026-12-22
**Artifacts**: spec.md, plan.md, tasks.md, data-model.md, contracts/interface-contract.md,
research.md, quickstart.md
**Constitution**: v1.9.0

This report is read-only. It changes nothing in the specification, the plan or the
tasks. The corrections it proposes are applied only after the person approves them, and
every change to the specification is followed by a run of `/speckit-clarify`, as the
constitution requires.

## Findings

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|----|----------|----------|-------------|---------|----------------|
| A1 | Consistency | CRITICAL | spec.md, §Out of Scope, first bullet | The out-of-scope section still says "The page points at the registration, so the page and that screen are published together." That is the wording of the decision that was replaced: the two actions are now pressed without effect and the registration is a separate specification that is still to be written. The specification contradicts itself. | Replace the sentence with the wording of the decision of the clarification run of 2026-12-22, and run the clarification again. |
| A2 | Consistency | HIGH | spec.md §FR-009 and §Clarifications; contracts/interface-contract.md §4 | FR-009 forbids the movement to go on for more than five seconds without the visitor being able to stop it. The clip is described as looping and the contract gives it no control to stop it. A continuous loop with no way to stop it contradicts FR-009. | The person decides: the clip loops and FR-009 is read as applying only to the transitions of the interface, or the clip stops by itself, or the clip gets a control to pause it. The specification is corrected with the answer. |
| A3 | Coverage | HIGH | spec.md §FR-018; tasks.md | FR-018 requires the same content and the same actions for a visitor who arrives through a link to a part of the page. No task produces or verifies it. | Add a task in the phase of User Story 4: the route serves the same content, and the end-to-end test enters the page through a link to a section and finds the same actions. |
| A4 | Coverage | HIGH | tasks.md T012, T013, T016; data-model.md | The tasks cite the data model by section or by entity, but not by field. The fields that carry a restriction are not cited by their canonical identity: `Action.href` (null while the screens do not exist), `Action.kind`, `FeatureGroup.id`, `ThemePreference.theme`, `ThemePreference.key`, `ClipContent.poster`, `ClipContent.src`. | Add the explicit citations to the tasks that implement them, so that the restriction of the field and the task that carries it can be checked. |
| A5 | Coverage | HIGH | spec.md §SC-008; tasks.md | SC-008 says that the absence of data is verified by the automated checks of the project. T020 checks the language and the vocabulary, but no task creates the check that no information of a private development and no data of a person appears. | Add a task: the automated check of the markup and of the resources the page loads, with the absence of any data of a private development and of any person. |
| A6 | Acceptance criteria | HIGH | spec.md §SC-001, §SC-002; quickstart.md journey 1 | The outcomes of ninety percent of the people are measurable only if the way of measuring is written down. The quickstart says what to ask, but not how many people, how they are chosen, or what counts as a correct answer. | Write the protocol of the measurement in the specification: the number of people, the question, and what an acceptable answer is. |
| A7 | Constitution | MEDIUM | constitution principle III; research.md decision 9; tasks.md T052 | The review record must state the categories of the OWASP Top 10 that apply, the ones that do not, and the control that is in place for each one. T052 asks for the review record, but it does not say that it carries that statement. | Make T052 say it explicitly, and point it at the list of research.md, decision 9. |
| A8 | Constitution | MEDIUM | constitution principle VI; tasks.md T048 | The constitution asks for a walk with the keyboard and for a pass with a screen reader at least once per release cycle. No task carries the pass with the screen reader. | Add the pass with the screen reader to T048 or to a new task, with what is checked and what is observed. |
| A9 | Constitution | MEDIUM | constitution principle V; tasks.md | Every task must list the scenarios of unit, end-to-end and regression testing, or must say why a category does not apply. The tasks carry the unit and end-to-end scenarios and never mention the regression ones. | State in the phases that the regression scenarios do not apply until a defect exists, and that the first defect adds the regression scenario that fails before the correction. |
| A10 | Consistency | MEDIUM | plan.md §Project Structure; tasks.md T046, T051, T052, T011 | The plan does not list the files that the tasks create: the configuration of the audit, the configuration of the deployment, the folder of the review records and the configuration of the application. | Add them to the structure of the plan, so that the plan and the tasks point at the same repository. |
| A11 | Consistency | MEDIUM | plan.md §Project Structure; tasks.md T049 | The theme file appears twice in the structure of the plan, once under the application and once under the styles, and the tasks use the second path. | Keep one path in the plan and make the tasks use it. |
| A12 | Constitution | MEDIUM | constitution, design gate; tasks.md T049 | The screens of this feature are produced in Stitch between the analysis and the implementation, and the constitution asks every step to leave its result in the repository. No task brings the reviewed screens into `docs/design/screens/`. | Add a task: the reviewed screens of the feature are brought into the repository, with the review result and the reason of any regeneration. T049 then removes the screens of the previous feature. |
| A13 | Coverage | MEDIUM | spec.md §FR-015; tasks.md | FR-015 asks that every error and empty state says what happened and what the person can do about it. The page reads nothing and has no state of that kind, but no task records that conclusion. | Add a task that records, in the task record, that the page has no loading, error or empty state, and why. |

## Coverage summary

| Requirement | Has a task | Task IDs | Notes |
|-------------|-------------|----------|-------|
| FR-001 | Yes | T019 | |
| FR-002 | Yes | T021, T023 | |
| FR-003 | Yes | T022, T023, T030 | |
| FR-004 | Yes | T030, T031, T032 | |
| FR-005 | Yes | T033 | |
| FR-006 | Yes | T016, T038, T039 | |
| FR-007 | Yes | T016, T027 | Weak: the absence of a contact channel and of a form is stated, but nothing verifies it |
| FR-008 | Yes | T017, T044 | |
| FR-009 | Yes | T017, T044 | Conflicts with the loop of the clip: see A2 |
| FR-010 | Yes | T024, T025, T026 | |
| FR-011 | Yes | T026, T042 | |
| FR-012 | Yes | T022, T026, T032 | |
| FR-013 | Yes | T006, T047, T048 | |
| FR-014 | Yes | T041, T043 | |
| FR-015 | Yes | T020 | See A6 for the states |
| FR-016 | Yes | T027, T029 | See A5 for the automated check |
| FR-017 | Yes | T046 | |
| FR-018 | **No** | — | See A3 |
| FR-019 | Yes | T018 | |
| FR-020 | Yes | T012, T033 | |
| FR-021 | Yes | T003, T013, T014 | |
| FR-022 | Yes | T014 | |
| FR-023 | Yes | T016, T036, T037 | |
| SC-001 | Yes | T021 | The protocol of the measurement is missing: see A6 |
| SC-002 | Yes | T029 | The protocol of the measurement is missing: see A6 |
| SC-003 | Yes | T036 | |
| SC-004 | Yes | T029, T030 | |
| SC-005 | Yes | T047, T048 | |
| SC-006 | Yes | T041 | |
| SC-007 | Yes | T042 | |
| SC-008 | Partial | T029 | The automated check is missing: see A5 |
| SC-009 | Yes | T046 | |

**Coverage**: 31 of 32 requirements have at least one task (96.9 percent). The one
without coverage is FR-018.

## Constrained-field coverage

| Field (`Entity.field`) | Canonical location | Implementing task | Notes |
|------------------------|--------------------|-------------------|-------|
| `Action.href` | data-model.md, Content model, `Action` | T016 | Cited by section only: see A4 |
| `Action.kind` | data-model.md, `Action` | T016 | Cited by section only: see A4 |
| `Action.label` | data-model.md, `Action` | T012, T016 | See A4 |
| `FeatureGroup.id` | data-model.md, `FeatureGroup` | T012, T030 | See A4 |
| `FeatureGroup.title`, `FeatureGroup.description` | data-model.md, `FeatureGroup` | T012, T032 | See A4 |
| `FeatureGroup.features` | data-model.md, `FeatureGroup` | T012, T030, T031 | See A4 |
| `Feature.title`, `Feature.description`, `Feature.icon` | data-model.md, `Feature` | T012, T032 | See A4 |
| `HeaderContent.headline`, `HeaderContent.supportingText` | data-model.md, `HeaderContent` | T012, T023 | See A4 |
| `HeaderContent.primaryAction`, `HeaderContent.secondaryAction` | data-model.md, `HeaderContent` | T012, T016 | See A4 |
| `PromiseContent.isolation`, `PromiseContent.moreThanShown` | data-model.md, `PromiseContent` | T012, T033 | See A4 |
| `ClipContent.alt`, `ClipContent.poster`, `ClipContent.src` | data-model.md, `ClipContent` | T012, T025, T026 | See A4 |
| `PageMeta.title`, `PageMeta.description` | data-model.md, `PageMeta` | T012, T027 | See A4 |
| `ThemePreference.theme`, `ThemePreference.key` | data-model.md, `ThemePreference` | T013, T014 | The entity is cited, the fields are not: see A4 |
| `LandingPageContent.meta`, `.header`, `.promise`, `.groups`, `.closing`, `.clip` | data-model.md, `LandingPageContent` | T012 | See A4 |

No task states a restriction that contradicts the data model. The gap is in the
citations, not in the values.

## Constitution alignment

- The twelve principles are covered by the plan and by the tasks. No principle is
  violated by the artifacts as they are.
- The design gate is honored: no task depends on the identifier of a screen, and the
  screens are produced between the analysis and the implementation. A12 proposes the
  task that brings them into the repository.
- The clarification requirement is honored: the clarification runs of the specification
  are recorded in the requirements checklist.
- The solo operation rule is honored: T052 asks for the review record that states that
  the author performed the review against every quality gate.
- A1 is a contradiction inside the specification, which the constitution treats as a
  defect and not as a wording problem.

## Unmapped tasks

None. Every task belongs to the setup, the foundation, one of the four user stories
or the final phase, and every task points at a file.

## Metrics

- Total requirements: 32 (23 functional requirements, 9 measurable outcomes)
- Total tasks: 52
- Coverage: 31 of 32 requirements with at least one task (96.9 percent)
- Ambiguity count: 2 (A2, A6)
- Duplication count: 0
- Critical issues: 1 (A1)

## Next actions

1. A1 must be resolved before the implementation: the specification contradicts
   itself, and the constitution treats that as a defect. The correction applies the
   decision that was already taken, and it is followed by a run of `/speckit-clarify`.
2. A2 is a decision of the person: the clip of the header loops, and FR-009 forbids
   a movement that goes on for more than five seconds without the visitor being able
   to stop it.
3. The remaining findings are corrections to the plan and to the tasks, and they are
   applied only after they are approved.
4. After the corrections, the screens of the feature are produced in Stitch, and the
   implementation starts.

## Resolution

The person reviewed the findings on 2026-12-22 and approved the application of all of
them. The two decisions that were theirs were taken first: the clip of the header
keeps its loop and gains a visible control that pauses it, and every correction was
applied to the specification, the plan and the tasks.

| ID | Resolution | Where |
|----|------------|-------|
| A1 | The out-of-scope section no longer says that the page and the registration are published together. It says that the two actions are built with this feature and connected to those screens when those screens are built. | spec.md, §Out of Scope |
| A2 | The clip keeps its loop and gains a visible control that pauses it, operable with the keyboard and labelled in Mexican Spanish. The requirement, the clarification, the entity, the edge case, the research decision, the contract and the content model all carry it. | spec.md FR-010, §Clarifications, §Key Entities, §Edge Cases; research.md decision 5; contracts/interface-contract.md §4; data-model.md `ClipContent.pauseLabel`, `ClipContent.resumeLabel` |
| A3 | A new task covers the shared link: the visitor who arrives through a link to a part of the page finds the same content and the same two actions. | tasks.md T044 |
| A4 | The tasks that implement the content, the theme and the action now cite the fields they carry by their canonical identity. | tasks.md T012, T013, T014, T016, T023, T027, T031, T034, T038, T039 |
| A5 | A new task builds the automated check that the page carries no information of a private development and no data of a person, so that SC-008 is verified and not read. | tasks.md T050 |
| A6 | The measurement of SC-001 and SC-002 is now written down: ten people each, the question that is asked, and what counts as a correct answer. | spec.md SC-001, SC-002; tasks.md T056 |
| A7 | The review record now states the categories of the OWASP Top 10 that apply, the ones that do not, and the control of each one, with a pointer to the list of the research. | tasks.md T058 |
| A8 | The keyboard walk is joined by a pass with a screen reader, with what is checked and what is observed. | tasks.md T051 |
| A9 | The tasks state that the regression scenarios do not apply until there is a defect to reproduce, and that the first defect adds the scenario that fails before the correction. | tasks.md, note of the tests |
| A10 | The structure of the plan now includes the configuration of the audit, the configuration of the deployment, the folder of the review records and the configuration of the application. | plan.md, §Project Structure |
| A11 | The theme file has one path in the plan, `src/styles/globals.css`, the one the tasks use. | plan.md, §Project Structure |
| A12 | A new task brings the reviewed screens of this feature into `docs/design/screens/`, with the result of the review and the reason of any regeneration. | tasks.md T052 |
| A13 | A new task records in the task record that the page has no loading, error or empty state, and why. | tasks.md T055 |

Two gaps were also closed in the data model while the corrections were applied: the
`ClosingContent` type had been used by the content of the page but had never been
defined, and the labels of the control that pauses the clip had no place in the
content model.

## Notes

- This report is the result of the `/speckit-analyze` step of the canonical flow, and
  it is kept in the repository because the constitution asks every step of the flow to
  leave its result where the next step and any reviewer can read it.
- The analysis itself did not modify the specification, the plan or the tasks. The
  corrections were applied afterwards, with the approval of the person, and are listed
  in the section of resolution above.