---
name: ready-pr
description: "Use for an existing pull request when the user says “pick up this PR”, “follow it until it is ready”, “full send this PR” or “merge when green”. Carry it to the requested endpoint."
---

# Follow a pull request

Read the existing PR, original intent, base, head SHA, required checks and feedback. When taking over old work, verify whether the current base already meets its goal. If so, return the upstream evidence and leave disposition to the owner unless closure was requested.

Match the endpoint. For a status or watch-only request, observe checks and report outstanding decisions. When asked to get it ready, resolve in-scope failures and feedback, verify the current head and monitor required checks. Mark a draft ready when requested. `Full stop` ends at ready for review. `Full send` includes merge through the normal branch rules. Use a native PR watcher when available or one GitHub watch path. Preserve contributor credit and report external blockers.

## Revalidate on a new head

Keep the last verified SHA and the evidence from `prove` or the PR description. A new head, including a push you make, invalidates the previous readiness decision. Fetch the new head to an isolated or clean checkout and compare it with the last verified SHA. Rerun the checks affected by the delta on that checkout, including the user-facing scenario if it changed. When the diff suggests a failure, run the affected check to confirm it when feasible. Expand coverage when the delta touches shared code or the check scope is uncertain. Explain any unaffected checks carried forward. Read required CI results and relevant feedback for the current head. Repeat if the head changes again. A previous green result does not clear a check affected by the new commit.

Resolve automated and human feedback against the current code and checks. Keep source fixes free of explanatory comments, prose docstrings, TODOs and commented-out code. Mark a PR ready or merge it only once the diff is free of additions of these kinds. Summarize the outcome in chat. When asked to publish a recap, update the PR description.

Read the live head immediately before changing readiness. If it moved, repeat verification before marking ready. Read it again with the draft state immediately after. If a concurrent push left a newer unverified head ready because of your mutation, restore the draft and revalidate. If restoration fails, report the state and stop before merge.

For a high [blast radius](../build/references/blast-radius.md), show the maintainer the risk and get their go-ahead before merging, including on “full send”. Merge only when requested, all applicable gates pass and the merge operation can require the verified head, such as `gh pr merge --match-head-commit <sha>`. After marking ready or merging, report the verified SHA, checks run, GitHub state and any remaining approvals. A request to “get it ready” ends at readiness.
