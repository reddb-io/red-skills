---
name: full-stop
working-mode: interactive
description: "Use when the user says “full stop” on a change, issue, or pull request. Continue through verification until the PR is ready for review."
---

# Full Stop

“Full stop” sets the delivery endpoint to an open pull request ready for review.

- For a new change or issue, use `build` and its [delivery procedure](../build/references/pr-delivery.md). Reproduce and diagnose an unexplained failure before fixing it.
- For an existing pull request, use [`ready-pr`](../ready-pr/SKILL.md) to continue from its current head.

Verify the current head, address feedback within scope, and follow checks through readiness. Confirm the PR is open and ready for review on the verified SHA. Leave merging to the maintainer.
