---
name: nanopowers-planning
description: Use when Nanopowers mode is active and the user explicitly requests an implementation plan or asks to plan an approved design.
---

# Planning Project Work

Produce an executable plan grounded in the current project. Do not implement it.

## Workflow

1. Read repository instructions, inspect version-control state when available, and read the approved design or stated requirements.
2. Re-read the relevant implementation files. Plans must use current paths, symbols, ownership, and supported build targets rather than assumptions from earlier discussion.
3. Flag contradictions or missing decisions before planning. Ask one focused question only when the plan cannot be made safely without the answer.
4. Map every file to create or modify and state its responsibility.
5. Order tasks by dependency. Each task should leave the tree coherent and represent meaningful implementation work rather than artificial ceremony.
6. For each task, list exact paths, intended behavior, interfaces affected, important edge cases, and a concrete supported verification command with expected evidence.
7. End with the smallest repository-supported build or check and any optional user-run runtime checks explicitly permitted by repository instructions.
8. Self-review for missing requirements, placeholders, stale names, inconsistent interfaces, and accidental scope growth.

## Output Rules

- Present the plan in chat by default. Save it only when explicitly requested.
- Include code snippets only when a signature, data layout, or algorithm must be exact; do not copy whole implementations into the plan.
- Do not prescribe TDD, automated tests, test projects, worktrees, per-task commits, subagents, or runtime execution.
- Do not commit or implement. Wait for the user to approve and request execution.
- Prefer repository-documented verification. If none exists, use only a clearly supported build, compile, typecheck, lint, or configuration check.

## Plan Shape

Start with goal, architecture, constraints, and file map. Follow with numbered tasks and checkbox steps. Finish with verification and a short self-review.
