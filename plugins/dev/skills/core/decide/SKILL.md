---
name: decide
working-mode: interactive
description: "Use when the user wants to plan a change, choose between designs or revisit an earlier decision, e.g. “vamos discutir essa ideia”, “essa decisão ainda faz sentido?” or “rethink our original design”."
---

# Plan a change

Read the affected behavior and earlier decisions. Locate the choice that changes the user's experience. If the repository or a cheap, reversible prototype can settle a technical question, inspect or run it. Bring the maintainer the product choice that remains, with the practical consequence of each alternative.

When revisiting a choice, recover the original reason from the issue, PR or historical ADR. Check whether its premise still holds for the affected consumers. Distinguish the current agreement from what the code already implements.

If asked to record an agreed change, write the new decision once. A task decision belongs in its issue. A rule shared across tasks belongs in the existing contract or guide its consumers consult. Put the scope, reason and any rollout boundary there. A record-only request ends with that edit. Keep unaffected tickets and accurate historical records intact. Only if an old document actively misdirects readers, add a link there to the current source. Creating a successor ADR is optional when the user explicitly wants one.

Deliver a decision or a plan with the smallest demonstrable slice, how to observe its result, and dependencies that actually constrain the order. A discussion can end with an open question. Draft or publish issues when the user also asks for tickets.
