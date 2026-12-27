---
name: decide
description: "Use when the user wants to plan a change, choose between designs or revisit an earlier decision, e.g. “let's discuss this idea”, “challenge this plan” or “does this earlier decision still make sense?”"
---

# Plan a change

Start at the affected entry point. Trace the code, active configuration and callers, and exercise the current behavior when practical. Use the project's domain terms. Answer questions the repo can settle yourself. Use a small disposable prototype to settle a technical uncertainty when it will change the decision.

If a choice depends on 3D geometry, use `model-3d` when installed to prototype just what separates the options. For example, compare lid clearance at the same opening angle. Report the measurement and keep the prototype disposable.

When evaluating a decision model for an application's runtime behavior, use `system-one` when installed to compare a typed judgment with the current rule. Keep the engineering choice here.

## Discuss open choices in rounds

Ask only when the answer would change the outcome, scope, constraints, or order of the work. Gather the facts first. State the relevant evidence and tradeoffs once, above the round.

Ask the unresolved choices whose prerequisites are already settled. A single choice can be the whole round. Save dependent choices for the next round. Number each one continuously across rounds (`Q01`, `Q02`, and so on). Write it as a direct question on one line, list the viable options on separate lines, then recommend one and explain why. Keep settled constraints in force when choosing which options to offer.

When revisiting a choice, use the issue, PR or historical ADR to recover intent and rationale. Check whether the premise still holds in the current implementation. Treat the operative code, runtime configuration and observed behavior as the evidence for what the product does today.

When the decision must survive implementation, identify where names, types, schemas, constraints or tests can express and verify it. Treat a plan as a proposal until the change runs. Keep the plan in the conversation. If asked to record the agreement for tracked work, update the existing issue with the scope and observable acceptance criteria. Treat any existing ADRs as read-only history.

When a choice still needs the maintainer after inspection, end the response with the numbered round and wait for their answer. Reassess the remaining choices before asking again. Once the choices are settled, deliver the smallest demonstrable plan, how to observe its result, and dependencies that constrain the order. Draft or publish issues when the user also asks for tickets.
