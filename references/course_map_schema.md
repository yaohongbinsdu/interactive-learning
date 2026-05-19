# Course Map Schema

Build the course around the learner's blind spots and goals.

## Principle

The course map is a reordering decision.
It should not mirror the table of contents unless the learner's needs happen to match it.

A good map answers:

- What should this learner learn first?
- Which misconception should be confronted early?
- Which sections are prerequisite versus optional?
- What can be skipped, delayed, or merged?

## Required inputs

Use both:

- Learner diagnosis
- Source skeleton

If either is missing, do not build the map yet.

## Output format

# Course Map

## Design summary
- Learner goal:
- Main blind spot being targeted first:
- What is intentionally skipped or delayed:
- Why this order is better than the source order:

## Units
For each unit, use:
- Unit number:
- Unit title:
- Central tension or misconception:
- What the learner should be able to do after this unit:
- Source components used:
- Why this unit comes now:
- Skip notes:

## Ordering heuristics

Default ordering preference:

1. Start where the learner is wrong, not where the source starts.
2. Teach the minimum prerequisite needed to understand that error.
3. Move from leverage to coverage.
4. Delay detail until the learner has a frame for it.
5. Mark some material as optional instead of forcing completeness.

## Red flags

Bad course map patterns:

- Simply renaming chapters as units
- Front-loading definitions with no tension or problem
- Including everything because it exists in the source
- Ignoring the learner's stated use case

## Example transformation

Bad:
- Unit 1: Introduction
- Unit 2: Definitions
- Unit 3: Chapter 3 ideas

Better:
- Unit 1: The learner's highest-value misconception
- Unit 2: The missing model needed to fix that misconception
- Unit 3: A case where the corrected model changes a real decision
