---
name: prove
working-mode: interactive
description: "Use when the user wants evidence that existing behavior or a candidate works, e.g. “check whether the fix worked”, “test this flow” or “verify the fix”."
---

# Verify behavior

Identify the candidate and the observable outcome. For a pull request, use its full head SHA and run from that checkout. Confirm the checkout and effective configuration match the candidate being verified. Exercise the actual entry point on that candidate with its active configuration. For a CLI that writes a file, inspect both the exit result and file contents. For a desktop persistence bug, use the affected control and reopen the app. Test on a disposable fixture when the operation would alter user data.

Read the state again after the action. After a reload or navigation, find the control again by role and name before using it as evidence. When the Redskilled operator profile is available, `ground-truth` covers evidence freshness and `verify` supplies the browser procedure for a CDP target. A native desktop or CLI check uses its own entry point.

For each check, return the full commit SHA, command or action, expected result and observed result. Include an artifact or run link when available. Label a dirty checkout as local work in progress and verify again on the committed candidate before using that result for a PR. A later head needs fresh evidence for the checks affected by its changes. If the entry point could not run, report the behavior as unverified and identify the blocker. Label any prediction from code inspection as an inference. A request to verify alone ends with the evidence and reproduction steps, including when the check fails.
