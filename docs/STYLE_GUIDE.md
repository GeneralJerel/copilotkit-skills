# Rule Authoring Style Guide

## Frontmatter

Every rule file must begin with YAML frontmatter:

```yaml
---
title: Short Actionable Title
impact: CRITICAL | HIGH | MEDIUM | LOW
impactDescription: brief description of why this impact level
tags: tag1, tag2, tag3
---
```

## Body Structure

### Heading

Start with a `##` heading that matches the frontmatter title exactly.

### Explanation

Write 2-3 sentences explaining:
- What the rule addresses
- Why it matters (the consequence of violating it)

Keep it concise. Agents need actionable guidance, not essays.

### Incorrect Example

Label with `**Incorrect (description of what's wrong):**` followed by a fenced code block.

- Use the appropriate language tag (`tsx`, `typescript`, `python`)
- Show the minimal code that demonstrates the mistake
- Do not add comments explaining what's wrong (the label does that)

### Correct Example

Label with `**Correct (description of what's right):**` followed by a fenced code block.

- Show the minimal fix, not a complete rewrite
- Use current CopilotKit APIs (v2+)
- Code should be production-ready, not pseudocode

### Additional Context (Optional)

After the examples, add brief notes about:
- Edge cases
- Related rules
- Alternative approaches

### Reference

End with a link to the relevant CopilotKit documentation page:

```markdown
Reference: [Page Title](https://docs.copilotkit.ai/...)
```

## Code Example Guidelines

- Use TypeScript/TSX for React and runtime rules
- Use Python for Python SDK rules
- Keep examples under 20 lines each
- Use realistic variable and function names
- Import only what's needed for the example
- Prefer functional components over class components

## Tag Guidelines

Tags should include:
- The section prefix (e.g., `provider`, `agent`, `tool`)
- Relevant CopilotKit package names
- Key concepts (e.g., `streaming`, `state`, `performance`)
- Keep to 3-5 tags per rule
