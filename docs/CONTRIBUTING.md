# Contributing to CopilotKit Skills

## Adding a New Rule

1. Copy `rules/_template.md` to `rules/{prefix}-{description}.md`
2. Choose the correct prefix from `_sections.md` in the target skill
3. Fill in frontmatter: `title`, `impact`, `impactDescription`, `tags`
4. Write a brief explanation (2-3 sentences)
5. Include clear **Incorrect** and **Correct** code examples
6. Add a reference link to CopilotKit documentation
7. Run `pnpm build` to regenerate AGENTS.md
8. Run `pnpm validate` to verify rule format

## Adding a New Skill

1. Copy `templates/skill-template/` to `skills/{skill-name}/`
2. Update `metadata.json` with skill-specific information
3. Update `SKILL.md` with trigger conditions and categories
4. Define sections in `rules/_sections.md`
5. Add individual rule files
6. Run `pnpm build` to generate AGENTS.md

## Rule Quality Checklist

- [ ] Title is concise and actionable
- [ ] Impact level is justified
- [ ] Incorrect example demonstrates a real mistake
- [ ] Correct example is production-ready
- [ ] Code examples use current CopilotKit APIs
- [ ] Reference link points to official docs
- [ ] Tags cover relevant search terms

## File Naming Convention

- Files starting with `_` are special (excluded from build)
- Rule files: `{prefix}-{description}.md` (e.g., `provider-runtime-url.md`)
- Section is inferred from filename prefix
- Rules are sorted alphabetically by title within each section
- IDs (e.g., 1.1, 1.2) are auto-generated during build

## Impact Levels

| Level | Description |
|-------|-------------|
| CRITICAL | Prevents application from functioning correctly |
| HIGH | Significant performance or correctness improvement |
| MEDIUM | Moderate improvement to code quality or performance |
| LOW | Incremental improvement or style preference |
