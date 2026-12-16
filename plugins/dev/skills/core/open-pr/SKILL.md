---
name: open-pr
working-mode: interactive
description: "Use when the user asks to file a pull request from a change or branch, e.g. “open a PR”, “push this branch and open a PR” or “file a pull request”."
---

# Open a pull request

Identify repository, head branch, intended base and the exact changes going into the PR. Use the `prove` evidence format for the claimed behavior. Reuse checks already run on the exact commit being pushed and run any missing or affected checks on that commit. Publish only once the diff is free of added explanatory source comments, prose docstrings, TODOs and commented-out code. Report any of these as work required in the diff. Reuse any existing PR for the same head and base. When asked to open one, publish the verified branch and create the PR using the connected GitHub tools or authenticated `gh`.

Lead with the problem, the user-visible change and a short Verification section naming the full tested SHA, actions and results. Identify any check still pending. Confirm the PR head after publishing. If it differs from the tested SHA, refresh the affected evidence before reporting the head as verified. Link the issue and preserve contributor credit. Use a closing keyword only when the merged change fully resolves the issue. On an ambiguous create response, look up the head and base before retrying. Return the PR URL and current status. If the user asks only for the PR description, deliver the draft in chat.
