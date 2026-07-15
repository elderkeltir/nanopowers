---
name: nanopowers-mode-guard
description: Use when the Nanopowers plugin redirects a workflow skill call because the other workflow mode is active.
---

# Workflow Mode Guard

The requested workflow skill belongs to the inactive family and was blocked.

- Do not retry that skill or load another skill from the same inactive family.
- Continue with the active workflow family.
- The user can switch explicitly by saying `use Nanopowers` or `use Superpowers`.
