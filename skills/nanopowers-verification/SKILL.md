---
name: nanopowers-verification
description: Use when Nanopowers mode is active and a code change is about to be called complete, fixed, successful, buildable, or ready for integration.
---

# Verifying Project Changes

Completion claims require fresh evidence from the current tree.

## Workflow

1. Read repository instructions and inspect the changed files and final diff.
2. Determine the smallest verification supported by the affected project and change type.
3. Prefer an exact repository-documented command. If none exists, use only a clearly supported build, compile, typecheck, lint, or configuration validation discovered from current project files.
4. Run verification after the final edit and read the complete result, including post-build or post-check steps.
5. Inspect version-control status and the relevant diff. Preserve unrelated changes and identify unverified generated output.
6. Report the exact command and result. If verification fails or cannot run, state that plainly and do not describe the work as complete.

## Verification Scope

- Code changes: the smallest supported build, compile, typecheck, or lint covering the affected code.
- Documentation or configuration only: parse, format, or structural validation; do not run an unrelated project build.
- Automated tests: only when the user explicitly requests them or repository instructions explicitly require them.
- Runtime checks: only when the user explicitly requests them and repository instructions permit them.
- No identifiable verifier: report verification as unavailable rather than guessing a command.

## Evidence Rules

- Do not rely on an earlier session, another agent's claim, or expected tool behavior.
- Do not add automated tests or test projects by default.
- Do not commit, amend, push, merge, or create a PR unless explicitly requested.
