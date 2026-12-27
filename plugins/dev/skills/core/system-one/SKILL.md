---
name: system-one
description: "Design or explain runtime decisions using System One models such as TypeSafe Jev. Use for “could a decision model replace these keyword rules?”, “how do I route tickets with TypeSafe?” or “when should the app defer to a person?”"
---

# Design a System One decision

A System One model answers a narrow question about text, an image or application state. The application combines that answer with facts it already knows and chooses an action. For example, a model can estimate whether an issue reports lost work. Code decides which queue sees it and who can close it.

## Start with one decision

1. Trace one input through the current rule to the visible outcome. Write down what a false alarm and a missed case each cost. If an exact check already works, keep it. Dates, counts, permissions and policy belong in code.
2. Identify the part that requires interpretation. Give the model the smallest set of named fields a person would need to answer quickly. Ask one observable question per signal. Keep the questions, criteria and thresholds together for review.
3. Map answers to actions in code. Cover ambiguous inputs, missing evidence and service failure. Preserve authorization checks and required human approvals regardless of probability.

## Pick the answer shape

TypeSafe's Jev supports these [question types](https://docs.typesafe.ai/go/primitives.md). Check what the project's provider supports before translating them.

| You need | Type | Example |
| --- | --- | --- |
| Probability of a single claim | Noul | Does the author report losing saved work? |
| One of several distinct options | Choice | Which editor does the report concern? |
| A rating on ordered levels with explicit criteria | Score | How complete are the reproduction steps? |
| A region in an image | Box | Where is the error banner in the screenshot? |

If several labels can apply, ask independent yes/no questions. When none may fit, add a Noul to check for a match or presence before acting on a Choice or Box. A Choice always picks an option. Use `choice` for a best guess and `probabilities[choice]` when the cost of a wrong action matters. Inspect the distribution across Score levels when the average could hide disagreement between extremes.

## Check the policy and the model separately

Test the policy offline with fixed responses at both sides of each boundary and a simulated failure. Evaluate the model against labeled examples held out from tuning, including negations, missing context and lookalikes. Compare missed cases, false alarms and review volume with the existing rule. Measure latency and cost before recommending a switch.

For an explanation, show the input, question, answer and resulting action. For an integration, use the project's existing provider and verify the caller's behavior. Clearly separate simulated results from observed model quality.

See the [TypeSafe walkthrough](references/typesafe.md) for an offline example, optional agent setup and a JavaScript SDK request. When working with TypeSafe, use its official `typesafe-ai` skill if available. Red Skills needs no provider account to teach or test the policy.

Based on the approach in [TypeSafe's agent skill](https://github.com/typesafe-ai/skills/blob/302eea662c54bca6730873fe245bec1d69ebc23d/skills/typesafe-ai/SKILL.md).
