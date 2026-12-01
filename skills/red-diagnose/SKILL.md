---
name: red-diagnose
description: "Use when the user asks to find the cause of an observed failure or fix a reported symptom, e.g. “descobre por que trava”, “corrige esse crash” or “debug this regression”."
---

# Diagnose a failure

Reproduce the reported failure through the affected entry point. Pin the version, inputs and observable symptom. Change one relevant condition at a time until evidence distinguishes the causes. Record a command, trace or observation that another person can repeat.

For “find out why”, finish with the cause and its evidence, or the precise uncertainty. If the user asks for a fix, implement the smallest supported change and repeat the original scenario. A flaky repro needs its observed frequency and conditions. If the affected interface is unavailable, name what you could exercise and what remains unproven.
