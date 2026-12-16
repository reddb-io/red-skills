---
name: decide
working-mode: interactive
description: "Use when the user wants to plan a change, choose between designs or revisit an earlier decision, e.g. “vamos discutir essa ideia”, “essa decisão ainda faz sentido?” or “rethink our original design”."
---

# Plan a change

Start at the affected entry point. Trace the code, active configuration and callers, and exercise the current behavior when practical. Locate the choice that changes the user's experience. Use a small disposable prototype to settle a technical uncertainty. Bring the maintainer the remaining product choice and the practical consequence of each option.

When revisiting a choice, use the issue, PR or historical ADR to recover intent and rationale. Check whether the premise still holds in the current implementation. Treat the operative code, runtime configuration and observed behavior as the evidence for what the product does today.

When the decision must survive implementation, identify where names, types, schemas, constraints or tests can express and verify it. Treat a plan as a proposal until the change runs. Keep the plan in the conversation. If asked to record the agreement for tracked work, update the existing issue with the scope and observable acceptance criteria. Create or edit architecture records only for an explicit documentation task.

Deliver a decision or a plan with the smallest demonstrable slice, how to observe its result, and dependencies that actually constrain the order. A discussion can end with an open question. Draft or publish issues when the user also asks for tickets.
