---
name: nanopowers-planning
description: Use when Nanopowers mode is active and the user explicitly requests a HuRenderer implementation plan or asks to plan an approved design.
---

# Planning HuRenderer Work

Produce an executable plan grounded in the current codebase. Do not implement it.

## Workflow

1. Read `CLAUDE.md`, check the branch, and inspect the approved design or stated requirements.
2. Re-read the relevant implementation files. Plans must use current paths, symbols, ownership, and build targets rather than assumptions from earlier discussion.
3. Flag contradictions or missing decisions before planning. Ask one focused question only when the plan cannot be made safely without the answer.
4. Map every file to create or modify and state its responsibility.
5. Order tasks by dependency. Each task should leave the tree coherent and be large enough to represent meaningful implementation work, not artificial two-minute ceremony.
6. For each task, list exact paths, intended behavior, interfaces affected, important edge cases, and a concrete verification command with expected evidence.
7. End with final build verification and any optional user-run runtime checks permitted by `CLAUDE.md`.
8. Self-review for missing requirements, placeholders, stale names, inconsistent interfaces, and accidental scope growth.

## Output Rules

- Present the plan in chat by default. Save it only when explicitly requested.
- Include code snippets only when a signature, data layout, or algorithm must be exact; do not copy whole implementations into the plan.
- Do not prescribe TDD, automated tests, test projects, worktrees, per-task commits, subagents, or renderer execution.
- Do not commit or implement. Wait for the user to approve and request execution.
- Prefer the smallest affected-project MSBuild verification; use the full solution when shared interfaces or multiple projects require it.

## Plan Shape

Start with goal, architecture, constraints, and file map. Follow with numbered tasks and checkbox steps. Finish with verification and a short self-review.
