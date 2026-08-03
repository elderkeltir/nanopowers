# Project-Agnostic Nanopowers Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Do not use subagents, TDD, automated tests, worktrees, or per-task commits unless the user explicitly changes the approved constraints.

**Goal:** Make the locally installed Nanopowers plugin available in every OpenCode project while moving HuRenderer-specific behavior into HuRenderer's repository instructions.

**Architecture:** Remove only the plugin's project-root activation guard and preserve all mode-management hooks. Rewrite the bootstrap and seven workflow skills as a thin generic layer whose defaults yield to direct user and repository instructions. Keep technology-specific commands and safeguards in each repository, adding only the missing HuRenderer code-review guidance.

**Tech Stack:** OpenCode JavaScript plugin hooks, Node.js ESM, Markdown skills and repository instructions, Git.

---

## Constraints

- Do not add TDD, automated tests, test projects, or a test harness.
- Do not add plugin options, project profiles, marker files, or technology detection.
- Do not change selector parsing, session recovery, default-Superpowers behavior, bootstrap filtering, skill suppression, or the mode guard.
- Do not use worktrees, subagents, runtime execution, or per-task commits by default.
- Keep the global OpenCode configuration and both projects' `opencode.json` files unchanged.
- Do not run a HuRenderer build for its documentation-only policy edit.
- Do not commit implementation unless the user explicitly requests a commit.

## Repository And Branch Setup

Nanopowers is already on its dedicated branch:

```text
C:\Users\aburs\nanopowers
design/project-agnostic-plugin
```

HuRenderer is currently on the unrelated `claude/level-loading-switching` branch. Before editing `CLAUDE.md`, return to `main` and create a dedicated documentation branch:

```powershell
git switch main
git switch -c docs/project-agnostic-nanopowers-policy
```

Expected: both commands succeed, and `git branch --show-current` prints `docs/project-agnostic-nanopowers-policy`. If either repository is dirty at execution time, preserve unrelated changes and stop only if they directly conflict with this plan.

## File Map

Nanopowers:

- Modify `plugin.js`: remove HuRenderer-only activation without changing mode mechanics.
- Modify `bootstrap.md`: make mode routing and default constraints project-neutral.
- Modify `skills/nanopowers-design/SKILL.md`: generic design workflow.
- Modify `skills/nanopowers-planning/SKILL.md`: generic implementation planning.
- Modify `skills/nanopowers-executing-plans/SKILL.md`: generic plan execution.
- Modify `skills/nanopowers-debugging/SKILL.md`: generic root-cause workflow without a universal approval gate.
- Modify `skills/nanopowers-parallel-agents/SKILL.md`: generic delegation constraints.
- Modify `skills/nanopowers-code-review/SKILL.md`: generic evidence-first review.
- Modify `skills/nanopowers-verification/SKILL.md`: repository-driven non-test verification.
- Modify `README.md`: document global local-project availability and policy precedence.
- Leave `skills/nanopowers-mode-guard/SKILL.md` unchanged.

HuRenderer:

- Modify `C:\Users\aburs\source\repos\HuRenderer\CLAUDE.md`: preserve graphics-specific review priorities.

### Task 1: Remove The Project Activation Guard

**Files:**
- Modify: `plugin.js:5-7`
- Modify: `plugin.js:36-52`
- Modify: `plugin.js:208-213`

- [ ] **Step 1: Remove the hard-coded root constant**

Change the top-level path setup to:

```js
const pluginDir = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.join(pluginDir, "skills");
const bootstrapPath = path.join(pluginDir, "bootstrap.md");
```

- [ ] **Step 2: Delete the project containment helpers**

Delete `normalizePath` and `isInsideHuRenderer` completely. `path` remains required by skill discovery and plugin-relative paths.

- [ ] **Step 3: Register hooks in every project**

Replace the guarded export opening with:

```js
export default async ({ client, directory }) => {
  async function modeForSession(sessionID) {
```

Do not change the returned hooks or any other function.

- [ ] **Step 4: Check JavaScript syntax and stale activation symbols**

Run from `C:\Users\aburs\nanopowers`:

```powershell
node --check plugin.js
rg -n "projectRoot|normalizePath|isInsideHuRenderer|source/repos/HuRenderer" plugin.js
```

Expected: `node --check` exits 0 with no output; `rg` exits 1 with no matches.

### Task 2: Generalize The Bootstrap And Core Workflow Skills

**Files:**
- Modify: `bootstrap.md`
- Modify: `skills/nanopowers-design/SKILL.md`
- Modify: `skills/nanopowers-planning/SKILL.md`
- Modify: `skills/nanopowers-executing-plans/SKILL.md`

- [ ] **Step 1: Replace `bootstrap.md`**

```markdown
<NANOPOWERS_BOOTSTRAP>
Nanopowers mode is active for this project session. Superpowers workflow skills are blocked until the user explicitly says `use Superpowers`.

Read and obey repository instructions before acting. Direct user and repository instructions override Nanopowers.

Load one skill when its trigger definitely matches:
- Explicit design, brainstorming, or architecture request: `nanopowers-design`.
- Explicit implementation-plan request: `nanopowers-planning`.
- Explicit request to execute an existing plan: `nanopowers-executing-plans`.
- Bug, crash, failure, regression, or unexpected behavior: `nanopowers-debugging`.
- Two or more substantial independent workstreams: `nanopowers-parallel-agents`.
- Review request or incoming review feedback: `nanopowers-code-review`.
- Before claiming code work complete or fixed: `nanopowers-verification`.

The user does not need to name individual skills. If asked to design and plan, finish and approve the design before loading planning.

Do not load skills for ordinary clear implementation work. Do not use a "1% chance" rule or load the same skill twice. Do not force designs, plans, TDD, tests, worktrees, subagents, documents, commits, or runtime execution.
</NANOPOWERS_BOOTSTRAP>
```

- [ ] **Step 2: Replace `skills/nanopowers-design/SKILL.md`**

```markdown
---
name: nanopowers-design
description: Use when Nanopowers mode is active and the user explicitly asks to design, brainstorm, or architect a project change.
---

# Designing Project Changes

Turn an explicit design request into an approved technical direction without starting implementation.

## Workflow

1. Read repository instructions, inspect version-control state when available, and obey repository and user constraints.
2. Inspect relevant code, documentation, configuration, and recent history. Do not edit files during design.
3. Establish goals, non-goals, constraints, success criteria, ownership, and affected boundaries.
4. If essential information is missing, ask one concise question at a time. Prefer choices when the tradeoff is clear. Do not ask questions already answered by the repository.
5. Present two or three viable approaches with concrete tradeoffs. Lead with the recommended approach and explain why it best fits the existing architecture.
6. Present the design in short sections appropriate to its size. Cover architecture, components and ownership, data or control flow, failure handling, compatibility, and verification.
7. Ask for approval. Revise only the disputed sections until the user approves the whole design.

## Output Rules

- Default to chat. Write or commit a design document only when explicitly requested.
- Keep the smallest scope that solves the requested problem. Identify unrelated cleanup as a non-goal.
- Follow existing project terminology and boundaries; do not invent abstractions before inspecting current code.
- Do not automatically load planning or begin implementation. The user decides the next step.
- Do not add TDD, automated tests, worktrees, subagents, commits, or runtime runs unless explicitly requested and allowed by repository instructions.

## Do Not Use

Do not load this skill for a clear implementation request, a plan-only request, code review, or bug investigation. Bugs use `nanopowers-debugging`.
```

- [ ] **Step 3: Replace `skills/nanopowers-planning/SKILL.md`**

```markdown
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
```

- [ ] **Step 4: Replace `skills/nanopowers-executing-plans/SKILL.md`**

```markdown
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
```

- [ ] **Step 5: Check core skill metadata and stale project wording**

Run:

```powershell
rg -n "HuRenderer|HuRender|MSBuild|vcxproj|renderer|CLAUDE\.md" bootstrap.md skills/nanopowers-design skills/nanopowers-planning skills/nanopowers-executing-plans
```

Expected: exit 1 with no matches.

### Task 3: Generalize Debugging, Delegation, Review, And Verification

**Files:**
- Modify: `skills/nanopowers-debugging/SKILL.md`
- Modify: `skills/nanopowers-parallel-agents/SKILL.md`
- Modify: `skills/nanopowers-code-review/SKILL.md`
- Modify: `skills/nanopowers-verification/SKILL.md`

- [ ] **Step 1: Replace `skills/nanopowers-debugging/SKILL.md`**

```markdown
---
name: nanopowers-debugging
description: Use when Nanopowers mode is active and a project has a bug, crash, hang, build failure, regression, incorrect output, or other unexpected behavior.
---

# Debugging Project Problems

Find the root cause before changing code. Follow any repository-specific approval gate.

## Investigation

1. Read repository instructions and capture the exact symptom, expected behavior, environment, and known reproduction steps.
2. Inspect relevant logs, errors, call sites, ownership, synchronization, and recent changes. Build or run diagnostics only when they provide evidence and repository instructions permit them.
3. Reproduce when feasible and authorized. If reproduction is unavailable, state that and continue with static evidence rather than inventing results.
4. Trace backward from the failure through data and control flow. At each boundary, identify the last known-good state and first known-bad state.
5. Form a specific hypothesis and seek evidence that could disprove it. Separate the initiating cause from downstream symptoms.
6. Check whether the same cause affects sibling paths, but do not expand into unrelated refactoring.

## Decide The Next Action

- For an investigation-only request, present the root cause, evidence, impact, proposed fix, risks, verification, and remaining uncertainty without editing.
- For a fix request, implement the smallest supported fix after establishing the root cause unless repository instructions require approval first.
- Stop and update the user before editing when the discovered fix materially changes requested behavior, architecture, or scope.
- If implementation reveals a different root cause, stop speculative edits and revise the diagnosis.
- Load `nanopowers-verification` before claiming the issue fixed.

## Avoid

- Symptom patches without explaining the causal chain.
- Multiple speculative edits at once.
- TDD, automated tests, test projects, or unsolicited runtime execution.
- Claims based only on code inspection when reproducible evidence was available.
```

- [ ] **Step 2: Replace `skills/nanopowers-parallel-agents/SKILL.md`**

```markdown
---
name: nanopowers-parallel-agents
description: Use when Nanopowers mode is active and a task has two or more substantial independent workstreams without shared files or sequential dependencies.
---

# Parallel Project Work

Use agents only when concurrency saves more effort than coordination costs.

## Decide First

Parallelize when workstreams have independent questions or file ownership and can return useful results without another workstream finishing first. Keep work inline when tasks are small, sequential, share implementation files, or require one evolving design decision.

## Dispatch

1. Partition work by responsibility, not by arbitrary file counts.
2. Give each agent one bounded outcome, exact paths or search area, relevant context, repository constraints, and the expected final report.
3. State whether the agent should research or edit. Tell every implementation agent not to introduce TDD or automated tests unless the user or repository explicitly requires them.
4. Include verification expectations and prohibit runtime execution, commits, and unrelated changes unless explicitly authorized.
5. Launch independent agents concurrently in one dispatch.
6. Do not duplicate their assigned work in the parent session.

## Integrate

Review returned evidence, resolve disagreements against current code, and synthesize one result. For implementation agents, check for overlapping edits before combining work and run the appropriate final repository-supported verification once the integrated tree is ready.

## Avoid

- One agent per trivial task.
- Multiple agents editing the same files.
- Delegating a prerequisite and its dependent task simultaneously.
- Forwarding raw reports without checking conclusions.
- Mandatory review agents or multi-stage review pipelines.
```

- [ ] **Step 3: Replace `skills/nanopowers-code-review/SKILL.md`**

```markdown
---
name: nanopowers-code-review
description: Use when Nanopowers mode is active and the user asks for a code review or provides review feedback needing technical evaluation.
---

# Reviewing Project Code

Prioritize concrete defects and technical evidence over summaries or agreement.

## Reviewing Changes

1. Read repository instructions and identify the requested review range. Inspect status, the relevant diff, surrounding code, and affected interfaces.
2. Trace behavior rather than reviewing isolated lines. Focus on correctness, behavioral regressions, security, resource lifetime, concurrency, API contracts, failure handling, and build integration, plus domain risks identified by the repository.
3. Verify each finding against current code. Do not report style preferences as defects or require automated tests unless the repository requires them.
4. Order findings by severity. Each finding must include a file and line reference, failure scenario, impact, and concise reasoning.
5. Put findings first. Follow with open questions or assumptions, then a brief summary only if useful.
6. If no findings are discovered, say so explicitly and mention residual risks or verification gaps.

Severity order: critical data loss, security, crash or deadlock; high correctness or major regression; medium contained behavior or maintenance risk; low actionable issue with limited impact.

## Receiving Feedback

1. Parse the reviewer claim into a concrete technical assertion.
2. Inspect the cited code and reproduce or reason through the scenario.
3. Accept, reject, or qualify the feedback based on evidence. Avoid performative agreement.
4. Ask a focused question when the requested behavior is ambiguous.
5. Implement feedback only when the user explicitly asks for implementation. If investigation reveals a bug, follow `nanopowers-debugging` and repository-specific approval rules.

## Output

Be concise and factual. Do not invent findings to fill a review, and do not modify code during a review-only request.
```

- [ ] **Step 4: Replace `skills/nanopowers-verification/SKILL.md`**

```markdown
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
```

- [ ] **Step 5: Check support skill metadata and stale project wording**

Run:

```powershell
rg -n "HuRenderer|HuRender|MSBuild|vcxproj|BackendDx12|Direct3D|CPU/GPU|headless|renderer|CLAUDE\.md" skills/nanopowers-debugging skills/nanopowers-parallel-agents skills/nanopowers-code-review skills/nanopowers-verification
```

Expected: exit 1 with no matches.

### Task 4: Document The Generic Plugin And Preserve HuRenderer Policy

**Files:**
- Modify: `README.md`
- Modify: `C:\Users\aburs\source\repos\HuRenderer\CLAUDE.md:81-87`

- [ ] **Step 1: Replace `README.md`**

````markdown
# Nanopowers

Nanopowers is a small local OpenCode workflow plugin. It coexists with Superpowers and provides a lighter workflow when explicitly selected.

The globally installed plugin is available in every local project. New sessions still default to Superpowers, so Nanopowers remains dormant until explicitly selected.

## Policy Boundary

Nanopowers owns reusable workflow behavior. Project-specific commands and policies remain in repository instructions instead of being repeated in every skill.

Instruction precedence is:

1. Direct user instructions.
2. Repository instructions such as `CLAUDE.md` or `AGENTS.md`.
3. Generic Nanopowers defaults.

Repositories should document technology-specific verification commands, branch and commit policy, runtime permissions, debugging approval gates, and domain-specific review concerns when they differ from generic defaults.

## Workflow Modes

Both plugins stay installed. New sessions default to Superpowers.

- `use Nanopowers`, `using Nanopowers`, `with Nanopowers`, or `Nanopowers mode` switches the current session to Nanopowers.
- Equivalent Superpowers phrases switch it back.
- The last explicit selector wins and remains active for later turns in that session.
- Inactive bootstraps and previously loaded inactive skill contents are removed from model context.
- Inactive-family skill calls are redirected to a small mode guard instead of loading the requested skill.
- Unrelated skills, including `customize-opencode`, remain available in both modes.

Plugin order is mandatory: Superpowers first, Nanopowers second.

## Nanopowers Routing

The user does not need to name individual skills. Natural-language intent selects them:

| Request | Skill |
|---|---|
| `Design this feature using Nanopowers` | `nanopowers-design` |
| `Create an implementation plan using Nanopowers` | `nanopowers-planning` |
| `Execute this plan using Nanopowers` | `nanopowers-executing-plans` |
| `Investigate this crash using Nanopowers` | `nanopowers-debugging` |
| Two or more independent substantial workstreams | `nanopowers-parallel-agents` |
| `Review these changes using Nanopowers` | `nanopowers-code-review` |
| Completion or fix claim after code changes | `nanopowers-verification` |

Ordinary clear implementation requests load no Nanopowers skill. A request to design and plan loads `nanopowers-design` first and `nanopowers-planning` only after design approval.

## Defaults

- Bootstrap target: no more than about 600 tokens.
- Individual skill target: no more than about 1,200 tokens.
- Skills load only on definite triggers and never twice in one workflow.
- Do not force designs, plans, TDD, automated tests, worktrees, subagents, documents, commits, or runtime execution.
- Prefer the smallest repository-supported non-test build or check before completion claims.
- Run tests only when the user explicitly requests them or repository instructions explicitly require them.

## Activation

Configure both plugins in this exact order:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["C:/Users/aburs/.config/opencode/INSTRUCTIONS.md"],
  "plugin": [
    "superpowers@git+https://github.com/obra/superpowers.git",
    "file:///C:/Users/aburs/nanopowers/plugin.js"
  ]
}
```

Quit and restart OpenCode after changing plugin, bootstrap, or skill files. Configuration-time files are not hot-reloaded.

## Removal

Remove the Nanopowers plugin entry from the global OpenCode config and restart OpenCode. Superpowers will continue working normally. The package does not modify projects or install dependencies.

## Origin And License

Nanopowers adapts workflow ideas and OpenCode loading behavior from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent. The retained MIT license is in `LICENSE`.
````

- [ ] **Step 2: Prepare a dedicated HuRenderer branch**

Run from `C:\Users\aburs\source\repos\HuRenderer`:

```powershell
git status --short
git switch main
git switch -c docs/project-agnostic-nanopowers-policy
git branch --show-current
```

Expected: initial status is clean, branch switches succeed, and the final command prints `docs/project-agnostic-nanopowers-policy`. If status is not clean, preserve the changes and resolve branch handling with the user before continuing.

- [ ] **Step 3: Add HuRenderer code-review priorities**

Insert this section after `### Debugging sessions` and before `### Git commits` in `C:\Users\aburs\source\repos\HuRenderer\CLAUDE.md`:

```markdown
### Code reviews
- Prioritize concrete defects in resource lifetime, CPU/GPU synchronization, shutdown, data layout, API contracts, and build integration.
```

Do not add Nanopowers-specific headings or duplicate existing build, runtime, test, debugging, branch, or commit policy.

- [ ] **Step 4: Validate documentation scope**

Run from `C:\Users\aburs\nanopowers`:

```powershell
rg -n "HuRenderer|HuRender|MSBuild|vcxproj|BackendDx12|Direct3D|CPU/GPU|headless|source/repos/HuRenderer" plugin.js bootstrap.md README.md skills
```

Expected: exit 1 with no matches.

Run from `C:\Users\aburs\source\repos\HuRenderer`:

```powershell
rg -n "^### Code reviews$|CPU/GPU synchronization" CLAUDE.md
```

Expected: exactly two matches in the newly added section.

### Task 5: Run Final Non-Test Verification

**Files:**
- Verify: all modified files in both repositories

- [ ] **Step 1: Validate the plugin and package metadata**

Run from `C:\Users\aburs\nanopowers`:

```powershell
node --check plugin.js
node -e "JSON.parse(require('fs').readFileSync('package.json', 'utf8'))"
```

Expected: both commands exit 0 with no output.

- [ ] **Step 2: Validate skill frontmatter coverage**

Run:

```powershell
rg -n "^name: nanopowers-|^description:" skills -g "SKILL.md"
```

Expected: two matches for each of the eight skill files, including the unchanged mode guard.

- [ ] **Step 3: Confirm project-specific coupling is absent from runtime plugin content**

Run:

```powershell
rg -n "HuRenderer|HuRender|MSBuild|vcxproj|BackendDx12|Direct3D|CPU/GPU|headless|source/repos/HuRenderer" plugin.js bootstrap.md README.md skills
```

Expected: exit 1 with no matches.

- [ ] **Step 4: Inspect final diffs and whitespace**

Run in `C:\Users\aburs\nanopowers`:

```powershell
git diff --check
git status --short
git diff -- plugin.js bootstrap.md README.md skills
```

Expected: `git diff --check` has no output; status lists only the intended Nanopowers files, including the plan if it remains uncommitted; the diff contains no mode-mechanics changes beyond removing the activation guard.

Run in `C:\Users\aburs\source\repos\HuRenderer`:

```powershell
git diff --check
git status --short
git diff -- CLAUDE.md
```

Expected: `git diff --check` has no output; only `CLAUDE.md` is modified; its diff contains the concise review section only. Do not run MSBuild because this is a documentation-only change.

- [ ] **Step 5: Report the restart requirement and optional smoke check**

Report that OpenCode must be quit and restarted because plugins and skills are loaded only at startup. Offer, but do not perform, these user-run checks after restart:

1. Open HuRenderer and explicitly select Nanopowers; confirm repository-specific MSBuild, debugging, runtime, and branch policies still come from `CLAUDE.md`.
2. Open another local project and explicitly select Nanopowers; confirm the generic bootstrap and skills are available.
3. Start a new session without selecting Nanopowers; confirm Superpowers remains the default.

## Plan Self-Review

- Every approved design requirement maps to a task.
- Runtime mode mechanics are unchanged except for removing project-root activation.
- All seven workflow skills become generic; the mode guard stays unchanged.
- HuRenderer-specific verification, runtime, debugging, branching, and commit policy remain in `CLAUDE.md`.
- The only new HuRenderer policy is its missing domain review priority.
- Verification uses syntax, metadata, text, and diff checks without TDD or automated tests.
- No plugin options, project profiles, test harness, worktrees, subagents, runtime runs, or mandatory commits are introduced.
