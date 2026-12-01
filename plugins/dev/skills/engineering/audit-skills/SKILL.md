---
name: audit-skills
working-mode: interactive
description: Use when the operator invokes /audit-skills to request the catalog quality scorecard. The current runtime does not serve this report.
argument-hint: "[--mechanical-only] [--runner R] [--json] [--human]"
disable-model-invocation: true
---

# /audit-skills

The `rs_dev` MCP lists `audit_skills` but refuses requests, including mechanical-only scoring. Tell the operator that the automated scorecard is unavailable in this runtime. A refusal here is expected with a healthy daemon.

See the [tool availability table](../afk/MCP.md#which-tools-answer-today-4113) for the runtime contract.
