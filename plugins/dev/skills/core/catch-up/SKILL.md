---
name: catch-up
description: "Get the user back into existing work when they say “catch me up”, “what did I miss on this PR”, “is this branch still needed” or “what is waiting on me”. Check whether the work still matters, recommend whether to continue, rework or drop it, and list the decisions only they can make. Read-only."
---

# Catch up on existing work

Get the user back into the work, or show that it can be dropped. Only read and report.

Identify the work from the named issue or PR, this thread, or the current branch. If more than one item fits and the choice changes the briefing, ask which one to check.

## Check whether it is still needed

Read the live issue and the linked PR or branch, including the current head, CI, review feedback and competing work. Use earlier discussion to recover the intent. Use current code, active configuration and checks to establish what works today. Refresh the default branch's remote ref and inspect it without moving the current checkout. If the code has moved to another repository, check it there. For an issue with no PR, compare the request itself with the current code.

- Was the work already merged or closed?
- Does the problem still exist on the default branch? For a bug report, compare the reported version with the release that contains the fix.
- Is a teammate's fix merged, or further along than this one?
- Have APIs, schemas, invariants or file locations changed so that the approach no longer fits, even if Git reports no conflicts?
- Is it still worth the user's attention?

Recommend one of these:

- **Continue** when the goal still matters and the approach fits the current code. Choose this for a borderline case.
- **Rework** when the goal still matters and upstream changes broke the approach. Name the smallest change that would make it fit.
- **Drop** only when clear evidence shows the goal is met or obsolete. Say whether it is already done or no longer worth doing, and cite the behavior or merged change that proves it.

If you cannot see part of the current state, say what is missing and how it limits the recommendation.

## Write the briefing

Write for someone who remembers where they left off and nothing since. Use plain words and keep the first three points readable in 15 seconds. Leave out commit logs, hashes, file paths and test counts unless the user needs one to act.

- **What this is:** the problem and why it still matters, in one sentence.
- **Where it stands:** what changed since the user last looked, or since their last activity on it, with the issue or PR link and the state of checks and reviews. Include a screenshot the work already produced when the change is visible.
- **Recommendation:** continue, rework or drop, with the evidence.
- **What's left:** up to three real blockers or remaining pieces. Omit this when nothing remains.
- **Waiting on you:** the decisions and steps only the user can take, riskiest first. Give each one its link, what it changes, your pick with the reason, and the risk. The user should be able to decide from this alone.
- **Next step:** one concrete action.

Something waits on the user when it needs their product choice, approval, access or an action that cannot be undone. Include any raised earlier and still open. Keep work you can do yourself out of the list, and never invent a decision to fill it. Write “unknown” for a fact you could not establish. If nothing waits on the user, say so.

When the user asks about the current conversation and no older work is in question, cover what happened since their last message and what waits on them. Skip the continue, rework or drop recommendation.

Finish at the briefing. Changes to the branch, GitHub state or running resources belong to an explicit follow-up. Use [`build`](../build/SKILL.md) for requested implementation or [`ready-pr`](../ready-pr/SKILL.md) to carry an existing PR to a requested endpoint.

Adapted from Theo Browne’s [Catch Up](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/catch-up/SKILL.md) and [Modernize](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/modernize/SKILL.md) in Tstack. The list of decisions waiting on the user comes from Lauren Tan’s [Ketchup](https://github.com/cursor/plugins/blob/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/pstack/skills/ketchup/SKILL.md) in Pstack.
