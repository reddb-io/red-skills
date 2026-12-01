---
name: red-issue
description: "Use when the requested deliverable is a GitHub issue or a set of tickets, e.g. “abre uma issue”, “rascunha esse ticket” or “split this plan into issues”."
---

# Write GitHub issues

Resolve the repository and read any supplied issue, comments or parent plan. Search for open issues describing the same behavior. Reuse a matching issue and return its URL. For a closed match, check what recurred.

Write the problem, observable outcome and acceptance criteria. Split work into independently demonstrable slices. Link real blockers and follow the repository's existing label conventions. A request for a draft ends with text in the conversation. For a creation request use the connected GitHub tools or authenticated `gh`. After a timeout, look up what was created before retrying. Return the URLs and outstanding dependencies.

“Issue for this crash” means capture the symptom and known evidence. Investigate the cause only when the request includes investigation.
