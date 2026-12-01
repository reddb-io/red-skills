# Review and delivery

## Identify the candidate

For a GitHub PR, read its purpose, linked issue, actual base and head SHA, comments and checks. For an old PR, compare its original purpose with today's base. Identify behavior already delivered upstream and preserve contributors' credit when taking over. For a local review include relevant staged, unstaged and new files. Freeze the candidate while it is being reviewed. Refresh the head after changes or a long wait.

If the base already satisfies the original intent, verify the behavior there and return the evidence and the relevant upstream commit or PR. Leave the old PR open for its owner unless the user requested closure.

## Review

Review both the requested behavior and the repository's established contracts. When the host supports independent review and the session allows it, give the reviewer the candidate, acceptance criteria and checks already run. Prefer a different model when available. An explicitly requested model or panel requires that capability. Report which reviewers actually participated. With only the current model available, label its assessment as a self-review.

A finding identifies a location, consequence and evidence. Demonstrate behavioral failures where practical. Cite the requirement for a contract mismatch. Preserve unresolved design disagreements and their tradeoffs. For a review-only request return findings in the conversation. Post a GitHub review or comment when requested.

If corrections are in scope, apply accepted fixes, repeat the relevant proof and ask for a focused re-review of the changed candidate. A material disagreement that survives a second look goes back to the maintainer with the evidence from both sides.

## Deliver to GitHub

For an open-PR request, reuse an existing PR for the branch and base when possible. Otherwise publish the requested branch and create the PR. Lead with the problem, what changed for the user, how it was verified, and the linked issue. After an ambiguous response from GitHub, look up the PR by repository, head and base before retrying.

Opening a PR ends with its URL and current status. A request to leave it ready includes monitoring required checks and addressing in-scope review feedback. For a draft PR, mark it ready for review once its scope and proof are complete if that is the requested endpoint. Report outstanding approvals and external blockers accurately. Merge only when the user requests it, the reviewed head still matches, required checks and approvals permit it, and the repository's merge method is respected. If the head moves, inspect the new candidate before acting. Confirm the final state from GitHub.
