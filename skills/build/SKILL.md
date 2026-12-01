---
name: build
description: "Use when the user asks to implement an agreed change or work an existing issue, e.g. “pega a #42 e implementa”, “faz essa feature” or “build this”."
---

# Implement a change

For an issue, read its body, latest comments, links and acceptance criteria in the correct repository. Check whether someone is already working on it or has a PR. For an agreed local change, start from the behavior described in the conversation.

For a reproducible bug, capture the failing behavior before changing it when practical. Implement the agreed slice, exercise the user’s entry point and review the resulting diff against the issue criteria. Report the change, evidence and any outstanding criterion.

A request to implement ends with the verified change on the working branch. If the user also asks for a PR, use the branch, evidence and issue reference to open it (`open-pr` when installed). Adopting a branch into the Redskilled queue is a separate operator request handled by `retake`. Use a closing keyword only when merging would fully resolve the issue.
