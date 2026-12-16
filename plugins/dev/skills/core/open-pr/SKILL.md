---
name: open-pr
working-mode: interactive
description: "Use when the user asks to file a pull request from a change or branch, e.g. “abre um PR”, “sobe esse branch e cria o PR” or “file a pull request”."
---

# Open a pull request

Identify repository, head branch, intended base and the exact changes going into the PR. Obtain evidence for the claimed behavior. Publish only once the diff is free of added explanatory source comments, prose docstrings, TODOs and commented-out code. Report any of these as work required in the diff. Reuse any existing PR for the same head and base. When asked to open one, publish the verified branch and create the PR using the connected GitHub tools or authenticated `gh`.

Lead with the problem, the user-visible change and how it was verified. Link the issue and preserve contributor credit. Use a closing keyword only when the merged change fully resolves the issue. On an ambiguous create response, look up the head and base before retrying. Return the PR URL and current status. If the user asks only for the PR description, deliver the draft in chat.
