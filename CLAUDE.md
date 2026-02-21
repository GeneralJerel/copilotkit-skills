# CopilotKit Skills — Claude Instructions

This repository contains rule-based best practices for building agentic applications with CopilotKit, optimized for AI agents and LLMs.

## Project Overview

- **Type**: Agent skills repository (rule-based, not tutorial-based)
- **Format**: Follows the [Agent Skills](https://agentskills.io/) format
- **Pattern**: Modeled after [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)

## Key Files

- `skills/*/SKILL.md` — Skill definition with trigger conditions and category overview
- `skills/*/AGENTS.md` — Auto-generated compiled document with all rules expanded
- `skills/*/rules/*.md` — Individual rule files with incorrect/correct code examples
- `skills/*/metadata.json` — Skill metadata (version, references, abstract)
- `scripts/build.ts` — Compiles individual rules into AGENTS.md
- `scripts/validate.ts` — Validates rule file format

## Development Workflow

1. Edit or add rules in `skills/*/rules/`
2. Run `pnpm build` to regenerate AGENTS.md files
3. Run `pnpm validate` to check rule format
4. Follow the style guide at `docs/STYLE_GUIDE.md`

## Conventions

- Rule files are named `{prefix}-{description}.md` (e.g., `provider-runtime-url.md`)
- Files starting with `_` are metadata files excluded from build
- Impact levels: CRITICAL > HIGH > MEDIUM > LOW
- All code examples must use current CopilotKit APIs (v2+)
- TypeScript/TSX for React/runtime rules, Python for Python SDK rules
