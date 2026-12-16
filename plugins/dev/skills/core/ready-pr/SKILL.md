---
name: ready-pr
working-mode: interactive
description: "Use when the user asks to take over, monitor, prepare or land a pull request, e.g. “retoma esse PR”, “acompanha o CI até ficar pronto” or “merge it when green”."
---

# Follow a pull request

Read the existing PR, original intent, base, head SHA, required checks and feedback. When taking over old work, verify whether the current base already meets its goal. If so, return the upstream evidence and leave disposition to the owner unless closure was requested.

Match the endpoint. For a watch-only request, report check results and outstanding decisions. When asked to get it ready, resolve in-scope failures and feedback, prove the fixes on the updated head and monitor required checks. Mark a draft ready for review when that is the requested delivery state. Preserve contributor credit. Report approvals and external blockers that still matter.

Resolve automated and human feedback against the current code and checks. Keep source fixes free of explanatory comments, prose docstrings, TODOs and commented-out code. Mark a PR ready or merge it only once the diff is free of additions of these kinds. Summarize the outcome in chat. When asked to publish a recap, update the PR description.

Merge only when requested, the reviewed head still matches and branch rules permit it. Verify the resulting state from GitHub. A green check or a request to “deixar pronto” ends at readiness unless merge was also requested.
