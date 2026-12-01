---
name: diagnose
description: "Investigate an unexplained failure, including a crash reported in a numbered issue. Use when the user wants the cause, or asks for a fix and the ticket gives symptoms or a repro but leaves the correction open, e.g. “parou de abrir, dá um jeito?” or “track down this regression”."
---

# Diagnose a failure

For a numbered issue, read its body and latest comments first. A maintainer may already have confirmed the cause and chosen a correction. If the request is to implement that correction, proceed with it (`build` when installed). A suggested cause still needs evidence.

Reproduce the reported failure through the affected entry point. Pin the version, inputs and observable symptom. Change one relevant condition at a time until evidence distinguishes the causes. Record a command, trace or observation that another person can repeat.

For “find out why”, finish with the cause and its evidence, or the precise uncertainty. If the user asks for a fix, implement the smallest supported change and repeat the original scenario. A flaky repro needs its observed frequency and conditions. If the affected interface is unavailable, name what you could exercise and what remains unproven.
