---
name: nanopowers-debugging
description: Use when Nanopowers mode is active and HuRenderer has a bug, crash, hang, build failure, regression, incorrect output, or other unexpected behavior.
---

# Debugging HuRenderer

Find the root cause before proposing a change. During debugging, never edit files until the user approves the diagnosis and proposed fix.

## Investigation

1. Read `CLAUDE.md` and capture the exact symptom, expected behavior, environment, and known reproduction steps.
2. Inspect relevant logs, errors, call sites, ownership, synchronization, and recent changes. Build when it provides evidence. Do not launch the renderer unless the user explicitly requests the permitted headless run.
3. Reproduce when feasible and authorized. If reproduction is unavailable, state that and continue with static evidence rather than inventing results.
4. Trace backward from the failure through data and control flow. At each boundary, identify the last known-good state and first known-bad state.
5. Form a specific hypothesis and seek evidence that could disprove it. Separate the initiating cause from downstream symptoms.
6. Check whether the same cause affects sibling paths, but do not expand into unrelated refactoring.

## Approval Gate

Present findings before editing:

- Root cause and supporting evidence, with file and line references.
- Why the observed symptom follows from that cause.
- The smallest proposed fix and exact files affected.
- Risks, behavioral consequences, and verification command.
- Remaining uncertainty or inability to reproduce.

Wait for explicit approval. An obvious fix, a failing build, or user urgency does not waive this gate.

## After Approval

Implement only the approved scope. If implementation reveals a different root cause or materially changes the fix, stop and update the user. Load `nanopowers-verification` before claiming the issue fixed.

## Avoid

- Symptom patches without explaining the causal chain.
- Multiple speculative edits at once.
- TDD, automated tests, test projects, or unsolicited runtime execution.
- Claims based only on code inspection when reproducible evidence was available.
