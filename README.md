# interactive-learning

`interactive-learning` is a reusable skill for turning dense source material into a personalized interactive learning path.

It is designed for cases where the learner does not just want a summary, but instead needs:

- learner diagnosis
- a source-grounded skeleton
- a reordered course map
- interactive teaching units
- transfer into real work or decisions

## Repository contents

```text
interactive-learning/
├─ SKILL.md
├─ README.md
├─ package.json
├─ bin/
│  └─ add.js
├─ references/
│  ├─ diagnostic_questions.md
│  ├─ skeleton_schema.md
│  ├─ agent_prompt_template.md
│  ├─ course_map_schema.md
│  └─ unit_template.md
└─ scripts/
   └─ convert_docx_to_md.ps1
```

## What this skill does

This skill is intended for use with long-form material such as:

- books
- research papers
- transcripts
- internal documentation
- meeting notes
- article collections

Instead of summarizing the material in author order, it helps reorganize the learning process around the learner's goal, misconceptions, and likely blind spots.

## Install into a project

Install this skill by cloning the repository into your project's skill directory.

The target location should be:

```text
.agents/skills/interactive-learning
```

### Clone directly into `.agents/skills`

If `.agents/skills` already exists, run:

```powershell
git clone https://github.com/yaohongbinsdu/interactive-learning.git .agents/skills/interactive-learning
```

### Clone into a specific project directory

For example, on Windows:

```powershell
git clone https://github.com/yaohongbinsdu/interactive-learning.git D:\code\read\.agents\skills\interactive-learning
```

### If the parent directories do not exist yet

Create the parent directory first, then clone:

```powershell
mkdir .agents\skills
git clone https://github.com/yaohongbinsdu/interactive-learning.git .agents/skills/interactive-learning
```

## Update the skill later

If you already cloned the skill, update it with:

```powershell
git -C .agents/skills/interactive-learning pull
```

Or with an absolute path:

```powershell
git -C D:\code\read\.agents\skills\interactive-learning pull
```

## Notes

- This repository is intended to be used as a standalone skill repository.
- If your environment uses project-scoped skills, clone this repository into `.agents/skills/interactive-learning`.
- The core skill files are `SKILL.md`, `references/`, and `scripts/`.
