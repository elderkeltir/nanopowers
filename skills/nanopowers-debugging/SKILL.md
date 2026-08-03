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
