<div align="center">

<img src="docs/hero.svg" alt="RedSkills by RedDB. A development workflow for coding agents from the first decision to the verified PR." width="100%">

[![Quick checks](https://img.shields.io/github/actions/workflow/status/reddb-io/red-skills/quick-checks.yml?branch=main&style=for-the-badge&label=checks&labelColor=0d1117)](https://github.com/reddb-io/red-skills/actions/workflows/quick-checks.yml)
[![Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-8b949e?style=for-the-badge&labelColor=0d1117)](LICENSE)

[Development flow](#development-flow) · [Get started](#skills-for-local-coding-sessions) · [Skill catalog](skills/README.md) · [Credits](#credits)

</div>

**RedSkills is the [RedDB](https://reddb.io) marketplace for coding agents.** Start with `dev` to take work from a product decision or GitHub issue through implementation, verification, review, and delivery. Ask for the result in your own words. Each skill has a clear place to stop.

> “Fix the crash in #42 and get the PR ready for my review.”

The agent reads the issue and the latest maintainer decisions. It reproduces the crash through the affected entry point, implements the agreed fix, and proves it on the candidate it ships. If the cause is still open, it investigates first. The request ends with a PR ready for review.

---

## Credits

We owe a lot to three people who made their agent workflows public.

- **Matt Pocock** showed us how to challenge plans using the team's own vocabulary, ask the questions that change the design, and turn GitHub issues into slices you can prove independently. [Matt's engineering skills](https://github.com/mattpocock/skills)
- **Lauren Tan (@poteto)** showed us what it means to let the code carry the team's decisions. Put constraints in structure, types and checks, and prove work on the surface people actually use. [Pstack](https://github.com/cursor/plugins/tree/main/pstack)
- **Theo Browne** showed us how natural phrases can specify the whole job, how independent reviewers can check the same candidate, and how an agent can follow a PR all the way to the requested endpoint. [Tstack](https://github.com/t3dotgg/tstack) · [T3 Code](https://github.com/pingdotgg/t3code)

Thank you all for sharing the methods, the prompts, and the code. The [Dev curation notes](.red/DEV-SKILL-CURATION.md) trace how RedDB adapted them.

## Development flow

You can enter at any step. The GitHub issue carries the agreed outcome when the work needs one. Each verification records which candidate produced the result.

```mermaid
flowchart TD
    A["Decide"]
    I["Track in GitHub"]
    B["Build"]
    D["Diagnose"]
    P["Prove on the candidate"]
    R["Review the diff"]
    O["Open PR with tested SHA"]
    F["Follow PR to readiness"]
    H["Rerun affected checks"]
    A -->|"track the work"| I
    A -->|"work in this session"| B
    I -->|"correction agreed"| B
    I -->|"cause open"| D
    D -->|"fix requested and cause found"| B
    B --> P
    P --> R
    R -->|"PR requested"| O
    O -->|"follow-up requested"| F
    F -->|"head changes"| H
    H --> F
```

| When you say | Dev reaches for | What comes back |
| --- | --- | --- |
| “Challenge this plan.” | [`decide`](plugins/dev/skills/core/decide/SKILL.md) | Code and configuration first. Any choice that still changes the plan comes in a numbered round with a recommendation. |
| “Could a System One model replace these keyword rules?” | [`system-one`](plugins/dev/skills/core/system-one/SKILL.md) | A typed question, the application's decision rules and an [offline TypeSafe example](plugins/dev/skills/core/system-one/references/typesafe.md). |
| “Record what we agreed in #42.” | [`issue`](plugins/dev/skills/core/issue/SKILL.md) | The existing issue updated with the outcome and observable acceptance criteria. |
| “Apply the fix agreed in #42.” | [`build`](plugins/dev/skills/core/build/SKILL.md) | The agreed change and a check through the affected entry point. |
| “Find out why the app keeps closing.” | [`diagnose`](plugins/dev/skills/core/diagnose/SKILL.md) | The cause supported by a reproduction, plus the fix if requested. |
| “How do we make this change easy?” | [`improve-architecture`](plugins/dev/skills/core/improve-architecture/SKILL.md) | Ranked places where a smaller interface could hide more of the complexity, with the one to do first. |
| “Which component fits this screen?” | [`design-system`](plugins/dev/skills/core/design-system/SKILL.md) | A choice grounded in the app's components, tokens, and actual renderer. |
| “Prototype a 3D enclosure for this board.” | [`model-3d`](plugins/dev/skills/core/model-3d/SKILL.md) | A model checked for fit using Sculta MCP when available or the project's modeling tools. |
| “Check that the fix works in the app.” | [`prove`](plugins/dev/skills/core/prove/SKILL.md) | The candidate, the action, and what the app actually did. |
| “Review this diff against the issue.” | [`review-pr`](plugins/dev/skills/core/review-pr/SKILL.md) | Consolidated findings tied to the candidate, with consequences and evidence. |
| “Run council on this PR.” | [`council`](plugins/dev/skills/core/council/SKILL.md) | An independent panel on the same candidate, with the actual models and providers identified. |
| “Open a PR for this change.” | [`open-pr`](plugins/dev/skills/core/open-pr/SKILL.md) | A PR linked to the work, with verification tied to the full SHA. |
| “Follow this PR until it is ready.” | [`ready-pr`](plugins/dev/skills/core/ready-pr/SKILL.md) | Checks, feedback, and readiness on the current head. |
| “Catch me up on #42.” | [`catch-up`](plugins/dev/skills/core/catch-up/SKILL.md) | What changed while you were away, whether the work still matters, what waits on you, and the next action. |
| “What can we learn from this session?” | [`retro`](plugins/dev/skills/core/retro/SKILL.md) | What went wrong, and the check that stops each problem from coming back. |

### How to use a System One model

Try asking “Our issue router flags every mention of deleting a file. Could a decision model recognize reports of lost work instead?” The model estimates whether the author describes losing saved work. The application uses that probability to choose a queue and sends uncertain cases to a reviewer.

The [TypeSafe walkthrough](plugins/dev/skills/core/system-one/references/typesafe.md) shows how to test that policy offline, install the optional TypeSafe skill and connect Jev through the JavaScript SDK.

### How RedDB works

- **Use the code to answer what exists today.** Trace the entry point, callers, and active configuration before asking. Keep planning in the conversation and tracked agreements in the issue.
- **Start new work from the current base.** Resume existing work at its actual PR head, with its authorship and context. Use a separate worktree when the current checkout has work in progress.
- **Make the behavior evident in the code.** Use names, types, constraints, and focused tests. Review blocks added explanatory comments, prose docstrings, TODOs, and commented-out code. Preserve required legal notices and directions read by tooling. Review findings go in chat. Publish a recap in the PR description when requested.
- **Carry the evidence with the commit.** Record the full tested SHA, the command or action, and the observed result. A head change sends the PR back through the affected checks before it can be marked ready. CI must belong to the current head.

### Choose where delivery stops

| Request | Endpoint |
| --- | --- |
| “Implement #42 and open a PR.” | A verified branch and an open PR. |
| [“Full stop on #42.”](plugins/dev/skills/core/full-stop/SKILL.md) | Implement, verify, open or reuse the PR, then follow through until it is ready for your review. |
| “Full send on #42.” | Follow through to merge once the verified head satisfies the repository's branch rules. A change with a high [blast radius](plugins/dev/skills/core/build/references/blast-radius.md) waits for your go-ahead. |

To carry an existing PR through delivery, start at `ready-pr`. The [delivery procedure](plugins/dev/skills/core/build/references/pr-delivery.md) explains how the skills hand off evidence and handle a moving head.

---

## Skills for local coding sessions

To use individual skills, copy the entire directory, including references, from [the flat Dev skill tree](plugins/dev/skills/core/) into your host's skills directory. For example, copy `plugins/dev/skills/core/decide/` as a directory named `decide`.

| Host | Personal skills directory |
| --- | --- |
| Claude Code and the Code tab in Claude Desktop | `~/.claude/skills/` |
| Codex CLI and desktop | `~/.agents/skills/` |
| RedCode CLI and desktop | `~/.agents/skills/` |

Use the home directory of the environment running the session, including the Linux home in WSL. For project scope, put the matching directory under the project root. Start a fresh session after installing or updating. Use the host's authenticated GitHub connection or `gh` for issue and PR actions.

### Install the marketplace

**Claude Code** (CLI or the Code tab in Claude Desktop)

```text
/plugin marketplace add reddb-io/red-skills
/plugin install dev@red-skills
```

**Codex**

```bash
codex plugin marketplace add reddb-io/red-skills
codex plugin add dev@red-skills
```

You can also select **RedSkills Dev** from the registered marketplace in the Codex desktop app. Open a fresh session after installation. If you previously copied a skill by hand, remove that copy so it is not listed twice.

**Antigravity**

Download the Dev ZIP from the [latest release](https://github.com/reddb-io/red-skills/releases/latest), extract it and run `agy plugin install` with the extracted directory. The release also includes an [Antigravity catalog](https://github.com/reddb-io/red-skills/releases/latest/download/marketplace.json) with the archive URL and SHA-256 checksum.

**OpenCode and RedCode**

Copy the skill directories inside `skills/core/` from the extracted Dev ZIP to `~/.config/opencode/skills/` for OpenCode or the `skills/` directory under the config path shown by `redcode debug paths` for RedCode. Keep each skill's references alongside its `SKILL.md`. Start a fresh session.

## Marketplace

| Plugin | Purpose |
| --- | --- |
| [`dev`](skills/README.md) | Engineering decisions, issues, implementation, verification, reviews, and PR delivery. |
| [`memory`](plugins/memory/README.md) | Reusable engineering evidence, including validation results, reasoning attempts, and skill telemetry. |
| [`brain`](plugins/brain/README.md) | Project-local knowledge, sources, connections, and cited answers. |

## Contribute

See the [contribution guide](CONTRIBUTING.md) and the [marketplace index](plugins/README.md).

[Apache-2.0](LICENSE) · [Attribution notices](NOTICE)

