---
name: daily-review
working-mode: spec-driven
description: Use when the operator requests the daily or weekly RedSkills activity report. The current runtime does not serve either period.
argument-hint: "[--period day|week] [--json] [--human]"
disable-model-invocation: true
---

# /daily-review

For the default day report, the `rs_dev` MCP refuses `daily_review`. For `--period week`, it refuses `weekly_review`. Report that the requested period is unavailable in this runtime. An unavailable report gives no evidence about how much work happened in the period.

See the [tool availability table](../afk/MCP.md#which-tools-answer-today-4113) for the runtime contract.
