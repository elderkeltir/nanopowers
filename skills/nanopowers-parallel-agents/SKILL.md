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
