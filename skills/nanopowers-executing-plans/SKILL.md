---
name: nanopowers-executing-plans
description: Use when Nanopowers mode is active and the user explicitly asks to implement or execute an existing implementation plan.
---

# Executing Project Plans

Carry an approved plan through implementation and verification without adding workflow ceremony.

## Before Editing

1. Read repository instructions, inspect version-control state when available, and read the complete plan.
2. Inspect the current files named by the plan. Plans describe intent, but current code is authoritative.
3. Check dependencies, stale paths or symbols, conflicts with current changes, and missing decisions.
4. Ask before starting only when a critical ambiguity changes behavior or scope. Otherwise resolve ordinary implementation details from existing patterns.
5. Create a concise `todowrite` list for meaningful tasks, with exactly one item in progress.

## Execution

1. Work in dependency order and make the smallest correct edits.
2. Keep existing architecture and naming unless the approved plan explicitly changes them.
3. Update todo status as work finishes; do not mark a task complete before its required build or validation succeeds.
4. If the plan is wrong but intent is clear, make the minimal correction and report it. Stop when the correction changes user-visible behavior, architecture, or scope.
5. Use `nanopowers-parallel-agents` only for genuinely independent substantial work. Do not delegate by default.
6. Do not introduce TDD, automated tests, worktrees, plan documents, review stages, runtime execution, or commits unless explicitly requested or required by repository instructions.
7. Continue through all unblocked tasks rather than pausing after arbitrary batches.

## Completion

Load `nanopowers-verification` after the final edit. Report implemented behavior, important deviations from the plan, changed files, and fresh verification evidence. Do not automatically commit, merge, push, create a PR, or run the project.

## Stop Conditions

Stop and ask when current changes directly conflict with the plan, required information is unavailable, verification repeatedly fails without a supported diagnosis, or continuing would modify unrelated user work.
