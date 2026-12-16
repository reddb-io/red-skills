---
name: diagnose
working-mode: interactive
description: "Find the cause of an unexplained failure. Use for “the app stopped opening, can you fix it?” or “track down this regression” when the issue still needs investigation, or when fresh evidence contradicts the accepted explanation."
---

# Diagnose a failure

Read the report and latest comments. Name the unresolved question the investigation must answer. A suggested cause is a hypothesis to test. When the cause and correction are already agreed and consistent with the evidence, proceed directly with the requested implementation.

Reproduce the reported failure through the affected entry point. Pin the version, inputs and observable symptom. Change one relevant condition at a time until evidence distinguishes the causes. Record a command, trace or observation that another person can repeat.

For “find out why”, finish with the cause and its evidence, or the precise uncertainty. If the user asks for a fix, implement the smallest supported change and repeat the original scenario. Express the fix in code and use a regression check to preserve it. Keep explanatory comments, prose docstrings, TODOs and commented-out code out of the fix. A flaky repro needs its observed frequency and conditions. If the affected interface is unavailable, name what you could exercise and what remains unproven.
