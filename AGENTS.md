# CopilotKit Skills — Agent Instructions

This repository contains rule-based best practices for building agentic applications with CopilotKit. Each skill is a self-contained package of categorized rules with incorrect/correct code examples, prioritized by impact.

## Repository Structure

```
skills/
├── copilotkit-react-patterns/   # React hooks, components, providers (25 rules)
├── copilotkit-agent-patterns/   # Agent architecture, AG-UI, HITL (20 rules)
├── copilotkit-runtime-patterns/ # Server runtime, endpoints, runners (15 rules)
├── copilotkit-python-patterns/  # Python SDK, LangGraph, CrewAI (20 rules) [planned]
├── copilotkit-generative-ui/    # Static, declarative, open-ended UI (20 rules) [planned]
└── copilotkit-production/       # Guardrails, observability, deploy (15 rules) [planned]
```

## How to Use These Skills

1. Each skill has a `SKILL.md` with trigger conditions — read it to determine when to apply
2. Each skill has an `AGENTS.md` with all rules compiled — read it for the full reference
3. Individual rules live in `rules/` with incorrect/correct code examples
4. Rules are prefixed by category (e.g., `provider-`, `agent-`, `tool-`)

## When to Apply

- **React patterns**: Any React code using CopilotKit hooks, providers, or chat components
- **Agent patterns**: Agent architecture, AG-UI protocol, state sync, HITL
- **Runtime patterns**: Server-side CopilotKit runtime setup, middleware, security
- **Python patterns**: Python SDK, LangGraph/CrewAI integration
- **Generative UI**: Tool call rendering, streaming components, application surfaces
- **Production**: Guardrails, observability, deployment hardening

## Rule Format

Each rule file contains:
- YAML frontmatter: `title`, `impact`, `impactDescription`, `tags`
- Brief explanation (2-3 sentences)
- `**Incorrect**` code example
- `**Correct**` code example
- Reference link to CopilotKit docs

## Build Commands

```bash
pnpm build       # Compile rules → AGENTS.md per skill
pnpm validate    # Validate all rule files
```
