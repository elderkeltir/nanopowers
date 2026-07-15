---
name: nanopowers-code-review
description: Use when Nanopowers mode is active and the user asks for a HuRenderer code review or provides review feedback needing technical evaluation.
---

# Reviewing HuRenderer Code

Prioritize concrete defects and technical evidence over summaries or agreement.

## Reviewing Changes

1. Read `CLAUDE.md` and identify the requested review range. Inspect status, the relevant diff, surrounding code, and affected interfaces.
2. Trace behavior rather than reviewing isolated lines. Focus on correctness, behavioral regressions, resource lifetime, concurrency and shutdown, CPU/GPU synchronization, data layout, API contracts, failure handling, and build integration.
3. Verify each finding against current code. Do not report style preferences as defects or require automated tests in a repository without a test harness.
4. Order findings by severity. Each finding must include a file and line reference, failure scenario, impact, and concise reasoning.
5. Put findings first. Follow with open questions or assumptions, then a brief summary only if useful.
6. If no findings are discovered, say so explicitly and mention residual risks or verification gaps.

Severity order: critical data loss, security, crash or deadlock; high correctness or major regression; medium contained behavior or maintenance risk; low actionable issue with limited impact.

## Receiving Feedback

1. Parse the reviewer claim into a concrete technical assertion.
2. Inspect the cited code and reproduce or reason through the scenario.
3. Accept, reject, or qualify the feedback based on evidence. Avoid performative agreement.
4. Ask a focused question when the requested behavior is ambiguous.
5. Implement feedback only when the user explicitly asks for implementation. If investigation reveals a bug, obey the `nanopowers-debugging` approval gate before editing unless the user already approved that exact fix.

## Output

Be concise and factual. Do not invent findings to fill a review, and do not modify code during a review-only request.
