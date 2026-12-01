# GitHub issues

Resolve the repository from the supplied URL, qualified reference or active checkout. Keep the owner and repository with the issue number when handing work across repos. Read the issue, comments, linked PRs and project instructions before changing an existing ticket.

For new work, search for an existing issue covering the same behavior. When an open issue already captures the requested work, return its URL and reuse it. For a closed match, check whether the behavior recurred before proposing a follow-up. Split only where a slice delivers an observable result or has a genuine dependency. Describe each slice with a problem, intended behavior and acceptance criteria someone can exercise. Record real blocking relationships using the tracker's supported links, or qualified references in the body. Follow the repository's label conventions when relevant.

Drafts stay in the conversation. When asked to create issues, publish the requested ones and return their URLs. If a create operation times out, re-read recent issues and match the intended ticket before retrying. On partial success, reuse the existing numbers and finish the missing relationships.

For “implement #42,” read the acceptance criteria and start the work in the current session. Check for an existing PR or branch before starting a second implementation. If newer comments contradict the original scope, surface the decision that changes behavior. Report the evidence against the criteria and link the issue when preparing a PR. Use a GitHub closing keyword only when the merged change would fully resolve the issue. A partial slice uses a plain reference.
