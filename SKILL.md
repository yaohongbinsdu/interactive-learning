---
name: interactive-learning
description: Turn books, long articles, course transcripts, meeting notes, research papers, and other dense materials into a personalized interactive learning path. Use this whenever the user wants to learn from a long source efficiently, says they want to digest a book or large document, asks for a study plan based on their goals, or wants Socratic teaching instead of a plain summary. Do not just summarize the material. Diagnose the learner first, extract a source-grounded skeleton second, then reorganize the learning path around the learner's blind spots and goals.
---

# Interactive Learning

This skill converts a large body of material into a learner-specific course.

The core idea is simple:

- The author's order is not the learner's order.
- The learner does not need a generic summary.
- The learner needs a diagnosis, a source-grounded skeleton, a reordered course map, and interactive units that force real understanding.

## When this skill is the right tool

Use this skill when the user wants to:

- Learn a book in a way that sticks
- Turn dense material into a custom study path
- Read for application, not completion
- Find blind spots before studying
- Reorganize long material around a real problem
- Use AI as a teacher or coach instead of a summarizer

Typical inputs include:

- A book file or chapter set
- Long article collections
- Course transcripts
- Internal documentation
- Meeting notes
- Literature reviews
- Research paper bundles

## Non-negotiable workflow

Follow these 7 steps in order.

Do not skip step 4.

Step 4 is the anti-laziness guardrail: you must extract and inspect a source-grounded skeleton before creating the course map. Without it, you will drift into generic teaching.

### Step 1: Confirm the learning target and material scope

Clarify:

- What material is being studied
- What files or text are available
- Whether the source is complete enough to analyze
- What outcome the learner wants after study

If the source is in `.docx`, use `scripts/convert_docx_to_md.ps1` first when appropriate.

### Step 2: Run learner diagnosis

Read `references/diagnostic_questions.md` and ask 4 diagnosis questions adapted to the user's goal.

Your purpose is not intake theater. Your purpose is to identify:

- Current understanding
- Misconceptions
- Immediate use case
- Desired transfer or application

After the learner answers, write a short diagnosis with this structure:

- Current level
- Likely blind spots
- What to skip for now
- What should be learned first

Do not flatter. Be precise.

### Step 3: Build the source inventory

List the available material and normalize it into analyzable chunks.

Examples:

- Book title, chapters, appendices
- Transcript sections
- Paper titles and abstracts
- Meeting note segments

If the source is too large, split it into manageable sections before deeper reading.

### Step 4: Build the skeleton before teaching

Read `references/skeleton_schema.md`.

Extract a skeleton of the source.

Every major claim or concept in the skeleton should, when possible, include:

- A concise proposition
- Why it matters
- Evidence or example in the source
- Exact chapter, section, or line reference
- Whether it is foundational, optional, repetitive, or advanced

Do not output a mushy summary.
Do not produce high-level vibes without references.
Do not create the course map yet.

If the material is large enough to benefit from parallel reading, use multiple subagents with the structure in `references/agent_prompt_template.md`, then merge their outputs into one unified skeleton.

### Step 5: Reorder the course around the learner

Read `references/course_map_schema.md`.

Use the diagnosis plus the skeleton to build a course map that is optimized for the learner, not copied from the original table of contents.

You may:

- Skip already-mastered basics
- Delay detail-heavy sections
- Jump directly to the learner's highest-value misconception
- Merge repetitive sections
- Flag appendices as optional

For each unit, explain briefly why it is in this position.

### Step 6: Teach through interactive units

Read `references/unit_template.md`.

Teach one unit at a time.

Each unit should usually contain:

- The misconception or tension being targeted
- A short explanation grounded in the source
- A forcing question, test, or prediction task
- A correction loop if the learner answers too quickly or incorrectly
- A transfer prompt that connects the concept to the learner's real use case

Do not dump all units at once unless the user explicitly asks for the full map only.

The skill works best when the learner must think before you explain.

### Step 7: Consolidate and transfer

At the end of a session, summarize:

- What the learner now understands
- Which blind spots were corrected
- Which source sections remain important
- How to apply the learning this week
- What the next unit should be

## Output modes

Choose the lightest output that fits the user's request.

### Mode A: Diagnostic kickoff

Use when the user has not started.

Output:

- 4 diagnosis questions
- One-sentence explanation of why you're asking them

### Mode B: Study blueprint

Use when the user wants the plan first.

Output:

- Learner diagnosis
- Source skeleton overview
- Reordered course map
- Recommended first unit

### Mode C: Live interactive tutoring

Use when the user wants to start learning immediately.

Output:

- Short diagnosis summary
- Current unit
- One forcing question
- Feedback on answer
- Next step

## Quality bar

A good result has these properties:

- Personalized to the learner's goal
- Faithful to the source
- Reordered around blind spots
- Interactive rather than purely expository
- Practical enough to transfer into work or decisions

A bad result looks like this:

- Generic summary of the material
- Original chapter list rephrased as a study plan
- No diagnosis of learner misconceptions
- No references back to source passages
- Teaching that explains before testing understanding

## Reference files

Read these when needed:

- `references/diagnostic_questions.md`
- `references/skeleton_schema.md`
- `references/agent_prompt_template.md`
- `references/course_map_schema.md`
- `references/unit_template.md`

## Final reminder

The value is not in compressing information.
The value is in reorganizing learning around the learner.
