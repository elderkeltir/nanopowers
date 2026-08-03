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

## Installation

Configure both plugins in this exact order:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": [
    "superpowers@git+https://github.com/obra/superpowers.git",
    "nanopowers@git+https://github.com/elderkeltir/nanopowers.git#v0.2.0"
  ]
}
```

Keep Superpowers before Nanopowers, then quit and restart OpenCode. Plugins and configuration files are not hot-reloaded.

## Removal

Remove the Nanopowers plugin entry from the global OpenCode config and restart OpenCode. Superpowers will continue working normally. The package does not modify projects or install dependencies.

## Origin And License

Nanopowers adapts workflow ideas and OpenCode loading behavior from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent. The retained MIT license is in `LICENSE`.
