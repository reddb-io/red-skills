---
name: catch-up
working-mode: interactive
description: "Give a read-only briefing on existing work when the user says “catch me up”, “what did I miss on this PR” or “is this branch still needed”. Check what changed and recommend whether to continue, rework or drop it."
---

# Catch up on existing work

Identify the work from the named issue or PR, this thread, or the current branch. If more than one item fits and the choice changes the briefing, ask which one to check.

Read the live issue and linked PR or branch when available. Check the current PR head, CI, review feedback, and any competing work that could cover the same outcome. Use earlier discussion to recover the intent. Use current code, active configuration, and checks to establish what works today.

Check the current default branch before judging whether the work is still needed. Refresh the remote ref as needed and inspect it without moving the current checkout. Verify whether the behavior is already fixed or the affected path is gone. Compare the intended base today with the assumptions in the branch's changes. Look for changed APIs, schemas, invariants, or moved code that would make the original approach a poor fit even if Git reports no conflicts.

If a teammate's PR is still open, explain what it covers and whether following it makes sense. If you lack access to the current state, identify the missing evidence and say how it limits the recommendation.

- Recommend **continue** when the goal still matters and the existing approach fits the current code.
- Recommend **rework** when the goal still matters and upstream changes invalidate the approach. Name the smallest change that would make it fit.
- Recommend **drop** when current evidence shows the goal is already met or obsolete. Cite the behavior or merged change that supports the decision.

Return a short briefing in chat. State the goal, where the work stands, the recommendation and its evidence, and one concrete next action. Link the issue, PR, or check that matters. Finish at the briefing. Changes to the branch, GitHub state, or running resources belong to an explicit follow-up. Use [`build`](../build/SKILL.md) for requested implementation or [`ready-pr`](../ready-pr/SKILL.md) to carry an existing PR to a requested endpoint.

Adapted from Theo Browne’s [Catch Up](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/catch-up/SKILL.md) and [Modernize](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/modernize/SKILL.md) in Tstack.
