# Dev skills for local coding sessions

The Dev plugin installs the skills below. Pick a skill by the outcome you want. A session can start anywhere in the table.

| What you say | Skill | Where it stops |
| --- | --- | --- |
| “Does this earlier decision still make sense?” | [decide](../plugins/dev/skills/core/decide/SKILL.md) | A choice tested against current code or a disposable prototype, or the question only the maintainer can settle. |
| “How do I use a System One model for triage?” | [system-one](../plugins/dev/skills/core/system-one/SKILL.md) | A question the model can answer, the policy that uses the answer and cases to test. |
| “Record this in #42” | [issue](../plugins/dev/skills/core/issue/SKILL.md) | The existing issue reflects the agreement and acceptance criteria. Asking for a draft keeps it in chat. |
| “Apply the fix agreed in #42” | [build](../plugins/dev/skills/core/build/SKILL.md) | The change on the branch, exercised against the issue's acceptance criteria. |
| “Find out why it freezes on reopening” | [diagnose](../plugins/dev/skills/core/diagnose/SKILL.md) | A reproduced cause, or a verified correction when a fix was requested. |
| “What is worth refactoring here?” | [improve-architecture](../plugins/dev/skills/core/improve-architecture/SKILL.md) | Ranked candidates for deeper modules with evidence, or the agreed interface for the one you pick. The source stays unchanged. |
| “Which component should filter the table and chart by date range?” | [design-system](../plugins/dev/skills/core/design-system/SKILL.md) | A screen blueprint or component choice checked against the app’s installed API, plus any gaps. |
| “Make a 3D model for this product viewer.” | [model-3d](../plugins/dev/skills/core/model-3d/SKILL.md) | A checked 3D asset or a measurement that answers a prototype question. |
| “They say the fix is in. Can you check it in the app?” | [prove](../plugins/dev/skills/core/prove/SKILL.md) | An observation from the affected interface on the candidate, including what still fails. |
| “Run council on this decision” | [council](../plugins/dev/skills/core/council/SKILL.md) | Independent assessments and the actual providers that participated. |
| “Review this PR diff against the issue” | [review-pr](../plugins/dev/skills/core/review-pr/SKILL.md) | One review in chat with code and check evidence. Added explanatory source comments require a fix. |
| “Push this branch and open a PR” | [open-pr](../plugins/dev/skills/core/open-pr/SKILL.md) | The new or existing PR URL, linked issue and verification evidence. |
| “Follow this PR until it is ready for my review” | [ready-pr](../plugins/dev/skills/core/ready-pr/SKILL.md) | The requested state of checks, feedback and readiness. Merging takes an explicit request. |
| “Full stop on #42” | [full-stop](../plugins/dev/skills/core/full-stop/SKILL.md) | A verified pull request ready for the maintainer to review. |
| “Catch me up on #42” | [catch-up](../plugins/dev/skills/core/catch-up/SKILL.md) | A read-only briefing on existing work, a recommendation grounded in the current default branch, and the decisions waiting on you. |
| “What can we learn from this session?” | [retro](../plugins/dev/skills/core/retro/SKILL.md) | Up to five findings, each with the check that prevents it. “Make sure this doesn’t happen again” also applies the fix. |

For **“fix the crash in #42”**, read the issue and latest comments first. An agreed correction selects `build` through the regression check. A symptom or an unconfirmed hypothesis selects `diagnose`. Reopen the investigation if the reproduction contradicts the accepted explanation or the fix fails. Projects using this convention can put this short instruction in `AGENTS.md`:

> For issue work, read the issue and its comments before exploring the code. Load the skill for the current task. When the issue specifies the agreed fix for a crash, use `build` through verification. When it provides symptoms, reproduction steps, or an unconfirmed hypothesis, use `diagnose`. Reopen the investigation if reproduction contradicts the accepted explanation or the fix fails.

“Implement #42 and open a PR” uses `build` then `open-pr`. [`full-stop`](../plugins/dev/skills/core/full-stop/SKILL.md) implements, verifies, opens, and follows the PR until ready for review. “Full send on #42” also authorizes the merge through the branch rules. A change with a high [blast radius](../plugins/dev/skills/core/build/references/blast-radius.md) waits for your go-ahead. Both continue in the same session. To follow an existing PR, start at `ready-pr`. See [Delivery through a pull request](../plugins/dev/skills/core/build/references/pr-delivery.md).

A separate request for evidence on an existing candidate selects `prove`. Pass the SHA, actions and observed results into the PR. If the head changes while following the PR, `ready-pr` reruns the affected checks before marking it ready.

On the first `council` request, the agent shows the available models and reasoning efforts, then saves your choices in `~/.red/council.yml`. Say “configure council” to update them. A full panel uses three providers. If a provider is unavailable, Council offers to continue with the available reviewers as a partial panel.

## How Dev handles decisions and reviews

Current code and the configuration it consumes are the source of truth for implemented behavior. Tests and fresh runs check that behavior. An issue records the requested outcome. Conversation and PR history can explain why a choice was made. Daily planning stays in the conversation and uses code or a disposable prototype to answer technical questions. A requested issue records only the outcome and how to verify it.

Write source changes with clear names and structure. Use types, constraints or tests to carry rules the program must uphold. Explanatory comments, prose docstrings, TODOs and commented-out code are review blockers. Preserve required legal notices and tool directives. Review findings go in chat with file and line references. If asked to publish a review summary, put it in the PR description.

## System One decision models

Use [system-one](../plugins/dev/skills/core/system-one/SKILL.md) when an application needs to interpret text or images before taking an action. For example, Jev can estimate whether a report describes missing saved work. Your code sets the threshold for priority triage and handles uncertainty and outages.

The [TypeSafe walkthrough](../plugins/dev/skills/core/system-one/references/typesafe.md) includes a runnable offline policy, optional installation commands and a server-side SDK example. Use `decide` for engineering tradeoffs such as choosing a storage engine.

## Desktop and web UI

Use [design-system](../plugins/dev/skills/core/design-system/SKILL.md) for the [application shell](../plugins/dev/skills/core/design-system/blueprints/application-shell.md), [dashboard](../plugins/dev/skills/core/design-system/blueprints/dashboard.md), [data explorer](../plugins/dev/skills/core/design-system/blueprints/data-explorer.md), [settings](../plugins/dev/skills/core/design-system/blueprints/settings.md), [forms](../plugins/dev/skills/core/design-system/blueprints/forms.md) or a [public product page](../plugins/dev/skills/core/design-system/blueprints/marketing.md). Each blueprint includes a scenario contributors can reproduce without private services.

Desktop apps and dashboards on either platform start at `tiny` or `compact`. Respect the user’s [density preference](../plugins/dev/skills/core/design-system/references/density.md). Use `compact` when no preference or dense product default is available.

## 3D design and prototyping

Ask for the model in your own words. When available, [model-3d](../plugins/dev/skills/core/model-3d/SKILL.md) prefers [Sculta MCP](../plugins/dev/skills/core/model-3d/references/sculta.md) for compatible work. Your tool choice takes precedence. Dev works without Sculta and does not install it. For a product viewer, `model-3d` handles the asset and `design-system` handles the controls.

## Install and explore

See the [host installation paths](../README.md#skills-for-local-coding-sessions), [how the skills were chosen](../.red/DEV-SKILL-CURATION.md) and the [alphabetical marketplace index](../plugins/README.md).
