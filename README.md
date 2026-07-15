# Nanopowers

Nanopowers is a small OpenCode workflow plugin tailored to HuRenderer. It coexists with Superpowers and provides a lighter workflow when explicitly selected.

The plugin is path-guarded. It registers no hooks or skills outside:

```text
C:\Users\aburs\source\repos\HuRenderer
```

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

## Token Budget

- Bootstrap target: no more than about 600 tokens.
- Individual skill target: no more than about 1,200 tokens.
- Skills load only on definite triggers and never twice in one workflow.
- Project-specific commands and policies remain in HuRenderer's `CLAUDE.md` instead of being repeated in every skill.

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

Quit and restart OpenCode after changing plugin configuration. Configuration is not hot-reloaded.

## Removal

Remove the Nanopowers plugin entry from the global OpenCode config and restart OpenCode. Superpowers will continue working normally. The package does not modify HuRenderer or install dependencies.

## Origin And License

Nanopowers adapts workflow ideas and OpenCode loading behavior from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent. The retained MIT license is in `LICENSE`.
