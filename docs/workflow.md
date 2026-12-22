# Feature workflow

**Version**: 1.0.0 | **Date**: 2026-12-22

This document states the procedure that takes a feature from its first sentence to its
tasks. It is the operational companion of the specification closure gate and of the
design gate of the constitution. The constitution states the rules; this document states
the steps.

## The commands, in order

| Step | Command | What it produces |
|---|---|---|
| 1 | `/speckit-specify` | The specification of the feature and its quality checklist |
| 2 | `/speckit-clarify` | The decisions that were open, written into the specification |
| 3 | `/speckit-plan` | The plan, the research, the data model and the contracts |
| 4 | `/speckit-tasks` | The tasks, in the order they are done |
| 5 | Implementation | The code, the tests and the screens |

The order is not a preference. A step MUST NOT begin before the previous one has
closed.

## The closure gate

The `/speckit-specify` command is not only the way a feature starts. It is also the
way a specification is closed, and it MUST be run again after every change to a
specification.

- The first run writes the specification of the feature.
- Every later run confirms that the specification still holds together: no placeholder
  left over, no requirement contradicting another, every requirement and every
  measurable outcome testable, and the derived artifacts saying the same thing as the
  specification.
- The run MUST be recorded in `checklists/requirements.md` of the feature, with the
  date and the result.
- A specification change without the result of a closure run MUST NOT be merged.

## What a closure run checks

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

## When the closure run finds an open decision

A closure run that finds an open decision MUST NOT close the specification by
deciding it on its own. The decision goes to the person through
`/speckit-clarify`, and the closure run is repeated until no open decision remains.

A decision is open when two reasonable readings of the specification would produce
different products, or when the specification promises something that nothing else in
it delivers.

## The artifacts of a feature

```text
specs/<number>-<short-name>/
├── spec.md                 # The specification
├── plan.md                 # The plan
├── research.md             # The decisions of the planning phase
├── data-model.md           # The entities and their rules
├── quickstart.md           # How to run and how to verify
├── checklists/
│   └── requirements.md     # The quality checklist and the record of the closure runs
└── contracts/
    ├── database-schema.sql # The schema and the isolation policies
    └── openapi.yaml        # The HTTP contract
```

## Before the tasks

- The specification is closed, and the record of the closure run is in the checklist.
- The open decisions are settled.
- The screens are generated in Stitch and reviewed, as described in docs/design.
- The contracts describe the same feature as the specification.
