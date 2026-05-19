# Skeleton Schema

Build a source-grounded skeleton before making any course map.

## Purpose

The skeleton is not a summary.
It is a structured extraction of the source's core claims, concepts, mechanisms, examples, and optional sections.

Its job is to answer:

- What is here?
- Which parts matter most?
- Which parts are foundational versus skippable?
- Where in the source does each idea live?

## Rules

- Prefer concrete propositions over themes.
- Attach a location reference whenever possible.
- Mark repeats and optional detail explicitly.
- Separate mechanism from example.
- Avoid vague bullets like "talks about human behavior".

## Recommended output shape

# Source Skeleton

## Source metadata
- Title:
- Author or source:
- Material type:
- Total sections analyzed:
- Coverage notes:

## Core claims
For each claim, use:
- Claim:
- Why it matters:
- Evidence or example from source:
- Location reference:
- Priority: foundational | important | optional | advanced

## Key concepts
For each concept, use:
- Concept:
- Working definition in source terms:
- Common misunderstanding to watch for:
- Depends on:
- Location reference:

## Mechanisms or causal logic
For each mechanism, use:
- Mechanism:
- How it works:
- Why learners usually miss it:
- Location reference:

## Examples or case studies
For each example, use:
- Example:
- What it illustrates:
- Can it be skipped after understanding the point?: yes | no
- Location reference:

## Skippable or repetitive sections
List sections that are:
- Repetitive
- Reference-only
- Overly detailed for the learner's goal
- Already covered by prior knowledge

## Open ambiguities
List points where:
- The source is ambiguous
- Multiple readings are possible
- More direct quotation may be needed

## Extraction standards

Good:
- Claim: System 2 often endorses intuitive answers instead of independently verifying them.
- Why it matters: This overturns the naive assumption that deliberate thought is automatically corrective.
- Location reference: Chapter X, example Y.

Bad:
- The author discusses thinking systems and some mistakes people make.

## If using subagents

Require each subagent to return the same schema so outputs can be merged reliably.
