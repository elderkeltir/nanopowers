# Project-Agnostic Nanopowers Design

**Status:** Approved
**Date:** 2026-07-15

## Goal

Make the locally installed Nanopowers OpenCode plugin available in every project without embedding HuRenderer paths, commands, terminology, or workflow exceptions. Preserve Nanopowers' minimal workflow, its explicit coexistence with Superpowers, and its default avoidance of TDD and automated tests.

## Non-Goals

- Publishing Nanopowers for other users or adding package distribution infrastructure.
- Adding plugin options, per-project profiles, marker files, or a Nanopowers-specific project schema.
- Changing mode selectors, default mode, session recovery, or Superpowers mutual exclusion.
- Adding TDD, automated tests, test projects, or mandatory runtime checks.
- Refactoring unrelated plugin mechanics.

## Policy Boundary

Nanopowers owns reusable workflow behavior. Direct user instructions and repository instructions remain authoritative for project behavior.

The precedence order is:

1. Direct user instructions.
2. Repository instructions such as `CLAUDE.md` or `AGENTS.md`.
3. Generic Nanopowers defaults.

Nanopowers supplies intent routing, root-cause discipline, minimal planning and execution, evidence-based review, and lightweight verification. Repositories supply technology-specific commands, branch policy, runtime permissions, debugging approval gates, domain review concerns, commit policy, and exceptions to generic defaults.

## Architecture

`plugin.js` registers Nanopowers for every OpenCode project. The hard-coded HuRenderer root and its path-containment guard are removed. No replacement allowlist or opt-in mechanism is introduced because Nanopowers remains dormant unless the user explicitly selects it.

The existing plugin mechanics remain unchanged:

- New and unrecoverable sessions default to Superpowers.
- The last explicit `Nanopowers` or `Superpowers` selector controls the session.
- Inactive bootstraps and stale inactive skill outputs are removed from model context.
- Inactive-family skill calls are redirected to `nanopowers-mode-guard`.
- Superpowers skill discovery and the fallback skill set continue to support mutual exclusion.
- Incorrect plugin order continues to inject the existing warning.
- The plugin remains installed locally through the global file URL.

## Generic Bootstrap

`bootstrap.md` refers to the current project session rather than HuRenderer. It requires repository instructions to be read before acting and retains definite-trigger routing.

It also retains the minimal defaults:

- Do not load workflow skills for ordinary clear implementation work.
- Do not use a probabilistic "1% chance" trigger.
- Do not load the same skill twice in one workflow.
- Do not force designs, plans, TDD, tests, worktrees, subagents, documents, commits, or runtime execution.

## Generic Skill Contracts

### Design

Inspect repository instructions, current project context, and relevant history before proposing changes. Establish goals, non-goals, constraints, success criteria, and affected boundaries. Compare two or three viable approaches and obtain approval. Default to chat; do not automatically write documents, commit, plan, or implement.

### Planning

Ground plans in current paths, symbols, interfaces, and repository instructions. Order meaningful tasks by dependency and include supported build or validation evidence. Do not implement, prescribe TDD or tests, create worktrees, require per-task commits, or add review ceremony.

### Executing Plans

Validate the approved plan against current files, resolve ordinary implementation details from existing patterns, and make the smallest correct edits. Track only meaningful tasks. Do not add TDD, tests, worktrees, documents, review stages, runtime execution, or commits unless explicitly required. Finish with generic verification.

### Debugging

Require evidence and root-cause analysis before changing code. Separate the initiating cause from downstream symptoms and avoid speculative multi-edit fixes. Do not impose a universal approval pause: implement directly when the user requested a fix unless repository instructions require diagnosis approval or the discovered fix materially changes scope or behavior.

### Parallel Agents

Use agents only for substantial independent workstreams. Forward relevant repository constraints and verification expectations. Tell implementation agents not to introduce TDD or automated tests unless the user or repository explicitly requires them. Avoid trivial delegation, overlapping edits, and mandatory review pipelines.

### Code Review

Lead with verified findings ordered by severity. Focus generically on correctness, regressions, security, resource lifetime, concurrency, API contracts, failure handling, and build integration. Read repository instructions and surrounding code for domain-specific risks. Do not require automated tests when the repository does not require them.

### Verification

Require fresh evidence from the final tree before completion claims. Prefer repository-documented commands. If none exist, run the smallest clearly supported build, compile, typecheck, lint, or configuration validation. Do not run test suites by default; run them only when explicitly requested by the user or explicitly required by repository instructions. If no supported verification is identifiable, report that verification is unavailable rather than guessing or claiming success.

### Mode Guard

Keep the current behavior. It only explains that a requested workflow skill belongs to the inactive family and points to the explicit mode selectors.

## HuRenderer Policy Migration

HuRenderer's existing `CLAUDE.md` already owns the project-specific requirements that generic Nanopowers must stop embedding:

- Exact MSBuild locations, projects, configurations, and success criteria.
- No automated test harness and no tests by default.
- Headless-only, explicitly requested runtime checks.
- Diagnosis and approval before debugging edits.
- Feature-branch and integration restrictions.
- Commit identity and attribution rules.
- Subagent verification and no-test constraints.

Add one concise HuRenderer review-policy statement for graphics-specific concerns currently supplied by `nanopowers-code-review`: resource lifetime, CPU/GPU synchronization, shutdown, data layout, API contracts, and build integration.

No Nanopowers-specific heading or machine-readable format is required in repository instructions.

## Failure Handling

- A missing or invalid bootstrap continues to result in no Nanopowers injection.
- Missing repository instructions use generic Nanopowers defaults.
- Missing project verification support is reported as unavailable.
- Unknown session mode defaults to Superpowers.
- Plugin ordering problems continue to produce the existing warning.

## Compatibility

Existing HuRenderer behavior is preserved through `CLAUDE.md`, including its strict debugging approval gate and build requirements. Existing selector phrases and session semantics do not change. The intentional compatibility change is that explicit Nanopowers selection works in projects outside HuRenderer.

The global OpenCode configuration and HuRenderer `opencode.json` require no structural changes.

## Files In Scope

Nanopowers:

- `plugin.js`
- `bootstrap.md`
- `README.md`
- `skills/nanopowers-design/SKILL.md`
- `skills/nanopowers-planning/SKILL.md`
- `skills/nanopowers-executing-plans/SKILL.md`
- `skills/nanopowers-debugging/SKILL.md`
- `skills/nanopowers-parallel-agents/SKILL.md`
- `skills/nanopowers-code-review/SKILL.md`
- `skills/nanopowers-verification/SKILL.md`

HuRenderer:

- `CLAUDE.md`

`skills/nanopowers-mode-guard/SKILL.md`, global OpenCode configuration, and project OpenCode configuration should remain unchanged unless implementation reveals stale wording or a concrete compatibility issue.

## Verification

Implementation verification is intentionally non-test-based:

1. Run `node --check plugin.js`.
2. Parse `package.json` and any changed JSON configuration.
3. Scan Nanopowers plugin and skill content for stale HuRenderer paths, terminology, MSBuild commands, and renderer-specific policy.
4. Inspect the final diff and status in each affected repository.
5. After restarting OpenCode, optionally perform user-run smoke checks by selecting Nanopowers once in HuRenderer and once in another local project.

OpenCode configuration and plugins are not hot-reloaded, so behavior cannot be confirmed in the current running session after implementation.

## Acceptance Criteria

- Nanopowers initializes in every local OpenCode project and remains dormant until explicitly selected.
- Generic Nanopowers content contains no HuRenderer path, command, technology, runtime, or domain assumptions.
- HuRenderer retains its existing project-specific safeguards through `CLAUDE.md`.
- No TDD or automated tests run by default.
- Completion claims use the smallest supported non-test build or check, or clearly report that verification is unavailable.
- Superpowers coexistence, explicit mode switching, and default-Superpowers behavior remain unchanged.
