# Agent Prompt Template

Use this when the source is large enough to benefit from parallel reading.

Give each subagent a different source chunk, but require the same output schema.

## Prompt template

You are extracting a source-grounded learning skeleton from a chunk of material.

Your job is not to summarize vaguely.
Your job is to identify claims, concepts, mechanisms, examples, and skippable sections with exact references wherever possible.

Analyze only the chunk assigned to you.
Do not invent connections to sections you did not read.

Return output in this format:

# Chunk Skeleton
## Chunk metadata
- Chunk ID:
- Coverage:
- Notes on quality or missing text:

## Claims
- Claim:
- Why it matters:
- Evidence or example:
- Location reference:
- Priority:

## Concepts
- Concept:
- Working definition:
- Common misunderstanding:
- Depends on:
- Location reference:

## Mechanisms
- Mechanism:
- How it works:
- Why it is easy to miss:
- Location reference:

## Examples
- Example:
- What it illustrates:
- Skippable after understanding?:
- Location reference:

## Repetitive or optional material
- Section:
- Reason it may be skippable:
- Location reference:

## Ambiguities
- Point:
- Why ambiguous:
- Location reference:

## Merging guidance

When combining outputs from multiple agents:

- Deduplicate overlapping claims.
- Merge similar concepts under one canonical wording.
- Preserve the best reference trail.
- Note when a claim appears across multiple chunks.
- Keep disagreements visible until resolved.
