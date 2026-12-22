# Feature workflow

**Version**: 3.0.0 | **Date**: 2026-12-22

This document states the procedure that takes a project and a feature from their first
sentence to their last task. It is the operational companion of the canonical flow and
of the specification closure gate of the constitution. The constitution states the
rules; this document states the procedure.

## The canonical flow

The work follows this flow and no other. Each command runs in the order shown, and a
step does not begin before the previous one has closed.

| Step | Command | What it does |
|---|---|---|
| 1 | `/speckit-constitution` | Creates the constitution of the project. Run once per project, and again to amend it. |
| 2 | `/speckit-specify` | Writes the specification of the feature and its quality checklist. |
| 3 | `/speckit-clarify` | Settles the decisions the specification leaves open, and writes the answers into it. It runs at least once after every run of `/speckit-specify`, and again after every update to the specification. |
| 4 | `/speckit-plan` | Produces the plan, the research, the data model, the quickstart and the contracts. |
| 5 | `/speckit-checklist` | Produces the checklists that act as unit tests for the requirements, one per domain of the feature. |
| 6 | `/speckit-tasks` | Writes the tasks, in the order they are done, each one with its own scenarios. |
| 7 | `/speckit-analyze` | Checks the specification, the plan and the tasks against each other, and reports what does not line up. |
| 8 | `/speckit-implement` | Implements the tasks, in the order the tasks define. |
| 9 | `/speckit-converge` | Compares what was built against the specification, the plan and the tasks, and appends the work that is still missing. |

The clarification is not optional, and it is not a step that is run once and left
behind:

- Every run of `/speckit-specify` is followed by a run of `/speckit-clarify` before
  the specification goes to `/speckit-plan`.
- Every update to a specification is followed by a run of `/speckit-clarify`, because
  an update can open a decision that nobody had noticed.
- The specification does not go to `/speckit-plan` while a decision is open.
- A clarification run that finds no open decision is still a valid run, and it is
  recorded like any other.

Three more things follow from the order:

- The constitution is the only step that is not per feature. It runs once when the
  project starts, and again whenever the rules of the project change.
- The flow can be restarted at any point. A change to the specification returns to
  `/speckit-specify`, as the closure gate requires.
- `/speckit-converge` closes the loop. A feature is not done until it reports that
  nothing remains to be built.

## The specification and the clarification, together

The clarification and the closure run work together, and they alternate:

```text
/speckit-specify  ->  /speckit-clarify  ->  /speckit-specify (closure)
                                      ->  /speckit-clarify  ->  /speckit-specify (closure)
```

- A closure run that finds no open decision ends the cycle. It does not require a
  further clarification run, because the specification it confirms is already closed.
  Without this rule the cycle could never end.
- A closure run that finds an open decision returns to `/speckit-clarify`, and the
  cycle continues until a closure run reports that no decision is open.
- The clarification never decides a question on its own. A question the specification
  leaves open is taken to the person, and the answer is written into the
  specification.
- Both records live in the quality checklist of the feature: the closure runs and
  the clarification runs, each with its date and its result.

## The closure gate

`/speckit-specify` is not only how a feature starts. It is also how a specification is
closed, and it MUST be run again after every change to a specification.

- The first run writes the specification of the feature.
- Every later run confirms that the specification still holds together.
- The run MUST be recorded in `checklists/requirements.md` of the feature, with the
  date and the result.
- A specification change without the result of a closure run MUST NOT be merged.

### What a closure run checks

1. The specification has no placeholder left from the template.
2. The functional requirements are numbered in a single sequence, with no duplicates.
3. The measurable outcomes are numbered in a single sequence, with no duplicates.
4. No requirement contradicts another, and no requirement promises something that no
   other part of the specification delivers.
5. Every requirement that a measurable outcome depends on has a scenario that proves
   it.
6. The data model, the database contract, the HTTP contract and the quickstart say the
   same thing as the specification.
7. The screens of the feature show the fields the specification asks for, and no
   field that it does not.
8. The checklist is complete, with no item left pending.

### When the closure run finds an open decision

A closure run that finds an open decision MUST NOT close the specification by
deciding it on its own. The decision goes to the person through
`/speckit-clarify`, and the closure run is repeated until no open decision remains.

A decision is open when two reasonable readings of the specification would produce
different products, or when the specification promises something that nothing else in
it delivers.

## The two kinds of checklist

The flow produces two different checklists, and they are not interchangeable.

| Checklist | Produced by | What it validates |
|---|---|---|
| The specification quality checklist | `/speckit-specify` | The quality of the requirements themselves. It is the record of the closure runs. |
| The domain checklists | `/speckit-checklist` | The completeness of the requirements in one domain of the feature. They are unit tests for the writing of the requirements, not tests of the software. |

## The artifacts of a feature

```text
specs/<number>-<short-name>/
├── spec.md                 # The specification
├── plan.md                 # The plan
├── research.md             # The decisions of the planning phase
├── data-model.md           # The entities and their rules
├── quickstart.md           # How to run and how to verify
├── tasks.md                # The tasks, in the order they are done
├── checklists/
│   ├── requirements.md     # The quality checklist and the record of the closure runs
│   └── <domain>.md         # The domain checklists
└── contracts/
    ├── database-schema.sql # The schema and the isolation policies
    └── openapi.yaml        # The HTTP contract
```

## Before the tasks

- The specification is closed, and the record of the closure run is in the checklist.
- The open decisions are settled.
- The screens are generated in Stitch and reviewed, as described in docs/design.
- The contracts describe the same feature as the specification.
