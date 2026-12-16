---
name: issue
working-mode: interactive
description: "Use when the deliverable is a GitHub issue, an update to an existing ticket or a set of tickets, e.g. “rascunha esse ticket”, “registra na #42 o que combinamos” or “split this plan into issues”."
---

# Write GitHub issues

Resolve the repository and read any supplied issue, comments or parent plan. Search for open issues describing the same behavior. Reuse a matching issue and return its URL. For a closed match, check what recurred.

When a task decision changes, update the existing issue body and its acceptance criteria. Preserve unrelated requirements and discussion. Describe the agreed outcome and label open proposals as such. Verify claims about today's behavior against the affected code, active configuration or a fresh run. Link that evidence. Use historical records for rationale. Keep the task decision in the issue.

Write the problem, observable outcome and acceptance criteria. Split work into independently demonstrable slices. Link real blockers and follow the repository's existing label conventions. A request for a draft ends with text in the conversation. For a creation request use the connected GitHub tools or authenticated `gh`. After a timeout, look up what was created before retrying. Return the URLs and outstanding dependencies.

“Issue for this crash” means capture the symptom and known evidence. Investigate the cause only when the request includes investigation.
