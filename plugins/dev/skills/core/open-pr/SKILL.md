---
name: open-pr
description: "Use when the user asks to file a pull request from a change or branch, e.g. “open a PR”, “push this branch and open a PR” or “file a pull request”."
---

# Open a pull request

If asked only for a PR description, return the draft in chat.

## Check the candidate

Identify the repository, head branch and intended base. Look up any existing PR for that head and base before pushing. Inspect the diff from the merge base to the candidate head and confirm it matches the requested outcome. Reuse verification for the exact commit being pushed and run any missing or affected checks on that commit. Require fixes for added explanatory source comments, prose docstrings, TODOs and commented-out code before publishing.

## Write the PR

- Follow the repository’s title conventions. Check recently merged PRs and commit history when the convention is unclear. Write a short title that still makes sense in Git history and states the effect of the change, such as “Restore the saved column order on reload”.
- Start the description with the problem from the issue or request and explain what changes for the user. Include implementation details when they help the reviewer evaluate a decision. Link the issue and use a closing keyword only when merging fully resolves it.
- When the [blast radius](../build/references/blast-radius.md) is medium or high, say what else could break, the fact that makes the change safe and whether you proved it.
- Add a short **Verification** section with the [full tested SHA, actions and observed results](../prove/SKILL.md). Link direct proof, such as a reproduced scenario or a before-and-after capture, when it helps the reviewer. If test coverage is relevant and no permanent test was added, say so and show how you verified the change.
- Include a separate GitHub CI status line in **Verification**. If CI is expected and has yet to finish on the candidate head, put `GitHub CI is pending.` in the PR body before submitting it. This includes CI that starts when the PR opens. Name any known pending checks.
- Preserve contributor credit. When model attribution is requested by the user or expected by the repository, use the model and harness names reported by the host, including any delegates that wrote part of the change. Use the harness name alone when the model is unknown. Check the title, body and attachments for secrets and private details before publishing.

## Publish and confirm

Publish the verified branch and reuse the PR for the same head and base. When creating a PR, use the connected GitHub tools or authenticated `gh`. Default to draft unless the user requests a ready PR. If the create result is ambiguous, look up the head and base before retrying. When GraphQL is rate-limited and the PR is confirmed absent, use the GitHub REST endpoint with the intended head, base and draft state.

Read the live PR head after publishing. If it differs from the tested SHA, refresh the affected evidence before reporting it as verified. Return the PR URL and current status in chat. When the user asks to follow the PR after opening, continue with [`ready-pr`](../ready-pr/SKILL.md) to the requested endpoint.

Adapted from [Theo Browne’s File PR in Tstack](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/file-pr/SKILL.md).
