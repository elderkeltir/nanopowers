---
name: nanopowers-design
description: Use when Nanopowers mode is active and the user explicitly asks to design, brainstorm, or architect a HuRenderer change.
---

# Designing HuRenderer Changes

Turn an explicit design request into an approved technical direction without starting implementation.

## Workflow

1. Read `CLAUDE.md`, check the current branch, and obey repository and user constraints.
2. Inspect relevant code, documentation, configuration, and recent commits. Do not edit files during design.
3. Establish goals, non-goals, constraints, success criteria, ownership, and affected boundaries.
4. If essential information is missing, ask one concise question at a time. Prefer choices when the tradeoff is clear. Do not ask questions already answered by the repository.
5. Present two or three viable approaches with concrete tradeoffs. Lead with the recommended approach and explain why it best fits the existing architecture.
6. Present the design in short sections appropriate to its size. Cover architecture, components and ownership, data or control flow, failure handling, compatibility, and build or runtime verification.
7. Ask for approval. Revise only the disputed sections until the user approves the whole design.

## Output Rules

- Default to chat. Write or commit a design document only when explicitly requested.
- Keep the smallest scope that solves the requested problem. Identify unrelated cleanup as a non-goal.
- Follow existing HuRenderer terminology and boundaries; do not invent abstractions before inspecting current code.
- Do not automatically load planning or begin implementation. The user decides the next step.
- Do not add TDD, automated tests, worktrees, subagents, commits, or renderer runs to the design unless explicitly requested and allowed by `CLAUDE.md`.

## Do Not Use

Do not load this skill for a clear implementation request, a plan-only request, code review, or bug investigation. Bugs use `nanopowers-debugging` because HuRenderer requires diagnosis and approval before edits.
