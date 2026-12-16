---
name: review-pr
working-mode: interactive
description: "Use when the user asks for findings on a diff or PR, e.g. “revisa esse PR”, “pede uma segunda leitura desse diff” or “review my changes”."
---

# Review a candidate

Read the request or linked issue for intent. For a PR capture the actual base and head. For local changes include relevant staged, unstaged and new files. Read the complete diff before opening supporting documents or delegating.

**Stop on a comment-only diff.** Use the diff and adjacent code to classify the additions. Preserve required legal notices and markers consumed by tooling. If the entire diff consists of added explanatory comments, prose docstrings, TODOs or commented-out code, give one blocking finding with file and line, ask for removal and state that it leaves an empty diff. When fixes were also requested, remove the additions and verify the empty diff before reporting. End the review there. This branch requires only the diff and nearby code. Keep existing ADRs and separate follow-up suggestions out of the response.

For other diffs, trace affected callers, active configuration and executable contracts. Give an independent reviewer a stable candidate and relevant checks when delegation is available and permitted. Prefer another model when available and identify actual participation. If a specific panel was requested, report any unavailable member.

Ground each confirmed finding in the diff and a code path, failing check or observed behavior. Compare with the base when the issue may predate the diff. Limit the entire report to the candidate, including observations, suggested fixes and follow-up tickets. Bring up a pre-existing issue or stale ADR only if the candidate worsens the problem or newly depends on it in a way that breaks the intended behavior. When evidence is inconclusive, report the open check separately.

Treat a new explanatory source comment, prose docstring, TODO or commented-out block as a required fix. Ask for clearer code or an executable constraint or test where the prose carries a real rule. Preserve required legal notices and markers consumed by tooling.

Return one consolidated review in chat with file and line, consequence and evidence. Keep GitHub review threads free of automated comments. When asked to publish a summary, put it in the PR description. If fixes are also requested, verify the changed candidate and check that its source diff contains zero new explanatory comments.
