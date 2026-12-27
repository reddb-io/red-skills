---
name: build
description: "Implement an agreed change. When an issue specifies the correction for a crash, own it through reproduction, patch and regression check. Use for “apply the fix we agreed on” or a new change requested through delivery, such as “implement #42 and open a PR” or “full send this change”."
---

# Implement a change

Use the agreed change from the conversation, or read the issue and latest maintainer comments in the correct repository. Check its acceptance criteria, existing branches and PRs.

For UI changes, use `design-system` when installed to check the app's existing components and tokens. For a whole screen, select the matching desktop or web blueprint and exercise its scenario with local data. Keep implementation and verification in this flow.

When the change needs new or edited 3D geometry, use `model-3d` when installed. Load the result in the target renderer and exercise the interaction that depends on it.

For a System One integration, use `system-one` when installed to define the model's question and exercise the application's policy for uncertain answers and failed calls.

For an approved bug fix, use this procedure through verification. Reproduce the reported failure when practical, apply the chosen correction and rerun the same case alongside the behavior to preserve. Reopen the cause only if fresh evidence contradicts the issue’s explanation or the fix leaves the original failure in place. For a feature, implement the agreed slice and exercise the user’s entry point. Review the resulting diff against the criteria and report the evidence.

Judge the [blast radius](references/blast-radius.md) before editing and verify to match it. Write tests against the acceptance criteria, through the interface callers use. Change an existing test only when the agreed behavior changed, and say which one and why. Remove code the change leaves unused. Run the project's own lint, type and test commands before calling the work done.

Use the code and active configuration to establish current behavior. Encode the change in the implementation and verify it at the relevant entry point. Keep source edits free of explanatory comments, prose docstrings, TODOs and commented-out code. Use names and structure for clarity, enforced constraints for invariants and focused tests for regressions. Remove those comments when replacing the code they describe. Preserve required legal notices and markers consumed by tooling. Keep task notes in the conversation or its existing issue.

A request to implement ends with the verified change on the working branch. If the user also asks for a PR, use the branch, evidence and issue reference to open it (`open-pr` when installed). Use a closing keyword only when merging would fully resolve the issue.

For an explicit request to implement through PR readiness or merge, including `full stop` and `full send`, follow [Delivery through a pull request](references/pr-delivery.md) and continue in the same session.
