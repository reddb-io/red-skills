---
name: council
working-mode: interactive
description: "Use when the user asks to convene the council for a specific question or candidate, e.g. “chama o council pra essa decisão” or “run council on this PR”."
---

# Convene a council

Give independent reviewers the same question and evidence. For a design decision, include the alternatives and the constraint that matters. For code, identify the issue or intended behavior, the exact diff or PR head, and relevant check results. Keep that candidate stable throughout the round.

Use the host’s available delegation tools to request one read-only assessment from each of three different providers in parallel. Honor any members the user names. Verify the provider and model identities exposed by the host. If some members are unavailable, identify the missing seats and label any results as a partial panel. If none can run, say so. A single model playing several roles counts as one participant.

Ask each participant for a recommendation, supporting evidence and the uncertainty that could change it. For code review, also ask for a score out of ten. Check findings against the candidate, attribute disagreements and explain which evidence supports your conclusion. Record each actual model and any score it supplied per round.

Return the synthesis in chat. When the request includes fixes, apply accepted changes after reviewers finish with the candidate and send the updated revision for a fresh round. Finish when the requested scope is resolved, or surface the decision if another round needs new evidence or user judgment. When publishing the summary to a PR is requested, update its description with the reviewed revision and results.

Adapted from [Theo Browne’s Council in Tstack](https://github.com/t3dotgg/tstack/blob/11e37a74d0a6868c121cd0910ab2b3bd9873b92a/skills/council/SKILL.md).
