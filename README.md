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

This package includes a CLI that copies the skill into a project-scoped skill directory.

### Use `npx`

```bash
npx @yaohongbinsdu/interactive-learning add
```

This installs the skill into the current directory under:

```text
.agents/skills/interactive-learning
```

### Install into a specific target directory

```bash
npx @yaohongbinsdu/interactive-learning add /path/to/project
```

On Windows, for example:

```powershell
npx @yaohongbinsdu/interactive-learning add D:\code\read
```

## Local development

Run the CLI locally from the repository root:

```powershell
node .\bin\add.js add
```

Or install into a specific directory:

```powershell
node .\bin\add.js add D:\code\read
```

## Publish to npm

Before publishing, make sure:

- you are logged into npm
- the package name is available
- the npm scope belongs to you or your organization

Then publish with:

```powershell
npm publish --access public
```

After publishing, users can install with:

```bash
npx @yaohongbinsdu/interactive-learning add
```

## Notes

- The CLI currently copies `SKILL.md`, `references/`, and `scripts/` into the target project.
- This repository is structured as a standalone distributable skill package.
- If your environment uses project-scoped skills, this package installs into `.agents/skills/interactive-learning`.
