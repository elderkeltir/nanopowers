---
name: nanopowers-verification
description: Use when Nanopowers mode is active and a HuRenderer code change is about to be called complete, fixed, successful, buildable, or ready for integration.
---

# Verifying HuRenderer Changes

Completion claims require fresh evidence from the current tree.

## Workflow

1. Read `CLAUDE.md` and inspect the changed files and final diff.
2. Determine the smallest affected project. Use the full solution when changes cross project boundaries, affect shared headers, or alter build configuration.
3. Run the relevant Debug x64 MSBuild command from `CLAUDE.md`. Direct `.vcxproj` builds must include the documented trailing-backslash `SolutionDir` property.
4. Read the final build summary. Success requires `Build succeeded` and zero errors; a successful compile followed by a failed post-build step is not a successful build.
5. Inspect `git status` and the relevant diff. Preserve unrelated user or agent changes and identify any unverified generated output.
6. Report the exact command and result. If verification fails or cannot run, state that plainly and do not describe the work as complete.

## Verification Scope

- Code changes: affected project build or full solution build.
- Shader changes: the shader project or full solution, depending on affected consumers.
- Documentation or configuration only: parse, format, or structural validation; no project build unless the configuration affects compilation.
- Runtime checks: only when the user explicitly requests them. Use headless mode and a small frame count exactly as required by `CLAUDE.md`; verify exit code only.

## Evidence Rules

- Run verification after the final edit, not before it.
- Do not rely on an earlier session, another agent's claim, or expected compiler behavior.
- Do not add automated tests or test projects.
- Do not commit, amend, push, merge, or create a PR unless explicitly requested.
