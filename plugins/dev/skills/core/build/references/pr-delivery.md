# Delivery through a pull request

Use when the request includes implementation and following the resulting PR through to a specific delivery state.

- “Full stop” or “build it and get the PR ready for my review” ends at ready for review.
- “Full send” or “implement this and merge it once the checks pass” includes merge through the repository’s normal branch rules.
- “Implement this and open a PR” ends with the PR opened. “What is the status of the PR?” asks for status.

Read the issue and latest maintainer decisions. If a PR already exists for this work, continue it through `ready-pr` and preserve contributor credit. If the requested fix still has an open cause, reproduce and investigate through `diagnose`; once the cause supports a fix, carry the result through the requested PR endpoint.

1. Implement in the appropriate branch or worktree. Verify the user-facing scenario and record the full SHA, exact checks and observations using `prove`'s format.
2. Review the candidate against intent, its diff and its [blast radius](blast-radius.md). Fix confirmed in-scope findings and rerun affected checks. Use the installed `council` when the user asks for a panel.
3. Open or reuse the PR with `open-pr`. Keep the Verification section attached to the tested commit.
4. Continue with `ready-pr` to handle checks and applicable feedback. Recheck the head before readiness or merge and rerun affected checks whenever it changes. Stop at the requested endpoint or report the concrete external blocker and the latest verified SHA.

Adapted from Theo Browne’s [Full Stop](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/full-stop/SKILL.md), [Full Send](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/full-send/SKILL.md) and [Babysit PR](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/babysit-pr/SKILL.md).
