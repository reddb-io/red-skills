---
name: council
working-mode: interactive
description: "Convene an independent panel when the user asks “call a council on this decision”, “get a multi-model review of this PR” or “run council on this PR”. Use “configure council” to choose participants and reasoning effort."
---

# Convene a council

Before delegating, follow [Council setup and preferences](references/preferences.md). Show available models and effort levels on first use, then save the user's confirmed choices in `~/.red/council.yml`. A setup-only request ends after saving the preferences.

Give independent reviewers the same question and evidence. For a design decision, include the alternatives and the constraint that matters. For code, identify the issue or intended behavior, the exact diff or PR head, and relevant check results. Keep that candidate stable throughout the round.

Use the host’s delegation tools to request a read-only assessment from each confirmed participant in parallel. Verify the provider and model identities exposed by the host. If a delegate fails to start or drops out, report the missing seat and label the results as a partial panel. A single model playing several roles counts as one participant.

Ask each participant for a recommendation, supporting evidence and the uncertainty that could change it. For code review, also ask for a score out of ten. Check behavior claims against the candidate's code and relevant runs as they arrive. Resolve findings by evidence and record disagreements. Treat reported scores as context for the findings. Flag added explanatory comments, prose docstrings, TODOs and commented-out code as required fixes. Preserve required legal notices and markers consumed by tooling. Attribute disagreements, explain which evidence supports your conclusion and record each actual model and any score it supplied per round.

Return the synthesis in chat. When the request includes fixes, wait until the round finishes before changing the candidate. Give any follow-up round the revised SHA, open findings and newly changed code. Express the fixes in code or executable checks. Finish when the requested scope is resolved, or surface the decision if another round needs new evidence or user judgment. Use the PR description for a requested publication of the summary.

Adapted from [Theo Browne’s Council in Tstack](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/council/SKILL.md).
