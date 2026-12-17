---
name: ask-red
working-mode: interactive
description: Ask which RedSkills flow fits the current situation. Use when the operator asks what to do now, which command to run, or how to route a task through RedSkills.
disable-model-invocation: true
---

# Ask Red

Use `/ask-red` to choose the next step when the operator asks which workflow fits.

A **flow** is a path through skills, not a single command. RedSkills has one
default lane, one exception lane, and several on-ramps that feed those lanes.

<what-to-do>

## 1. Classify The Situation

For the default Dev plugin in Claude Code, Codex or Redcode, match the requested result to the installed skill.
Issue drafting or filing uses `issue`, implementing a defined change uses `build`,
and opening, reviewing and following a PR use `open-pr`, `review-pr` and
`ready-pr` respectively. Product and architecture decisions, troubleshooting and checking an existing
change use `decide`, `diagnose` and `prove`. A PR number alone does not choose the route.
Use `design-system` for desktop and web screen blueprints, density, motion and component choices grounded in the current app. An agreed UI change stays in `build` through verification.
Use `decide` to challenge a plan or revisit a choice. Inspect the current implementation first, then ask the remaining decisions in rounds with a recommendation. Updating what was agreed for a ticket uses `issue` to record intent and observable acceptance criteria. Reserve the marketplace's `/adr-editor` for explicit maintenance of the legacy ADR collection.
For a crash in a numbered issue, choose from the ticket and latest comments before inspecting the implementation. An unexplained symptom or hypothesis calls for `diagnose`. An agreed correction stays in `build` through the regression check. Reopen investigation if the observed behavior contradicts the accepted explanation or the original failure persists.
Use `prove` to reproduce behavior, `review-pr` for a consolidated review of the diff in chat, and
`ready-pr` to follow checks or feedback through the requested PR state.
Use `catch-up` when asked what changed on existing work or whether it is still needed. It gives a read-only briefing and a recommendation based on the live issue, PR and current default branch.
Use `council` in the default Dev catalog to configure participants and reasoning effort or convene a panel on a decision or PR. It saves preferences in `~/.red/council.yml` and reports which providers actually participated.
“Full stop” uses `full-stop` for an issue, change, or existing PR and ends ready for review. For other new changes requested through delivery, `build` continues through `open-pr` and `ready-pr`. For an existing PR, enter at `ready-pr`. “Full send” includes merge when the verified head satisfies the branch rules.
The marketplace README links the flat catalog and standalone installation. The old
single-entry `work` experiment is in quarantine. Route an explicit Work workflow
request there only in a session where the operator installed that experiment.
The working modes below apply to the Redskilled operator profile. Its commands can be exposed with the legacy installation documented in the marketplace README.

**Route by repository ownership.** Skills and marketplace content belong to
`reddb-io/red-skills`; software, hooks, MCPs, apps and package publication belong
to `reddb-io/redskilled`. For missing commands, repair the installed runtime
before retrying a skill; do not recreate executable helpers in the marketplace.

**Route by Working mode first** (ADR 0150 §1). Work enters four ways, each skill
declares which one it serves in its header, and the mode decides whose checkout is
at stake: **interactive** and **ADR-editing** run in a Worktree under this
checkout, while **spec-driven** and **ad-hoc** run in workspaces the `redskilled`
daemon places.

**Tracked work defaults to `/afk`** — the spec-driven entrance. If the work is
already a Ticket, should be a Ticket, or belongs to a Spec, route it through
`/afk`. This is the modus operandi. `/afk` is thin: it registers the Project with
the daemon at a runner and a target, arms the drain, and observes.

**Ad-hoc work goes to `/go`** — one dispatch call carrying one approved demand,
then observation. Use `/go` only for a concrete one-off demand that does not
already belong on the tracker; the Worker it returns is stamped
`current.kind=go`, and read-only investigations are dispatched in `scout` mode
with `current.kind=scout`. If the work is already tracked, keep it in `/afk`; if
it is parked, use `/retake` or `/hitl`.

**Ideas become Specs before execution.** For a fuzzy idea that fits in one
conversation, run `/start`, then `/to-spec`, then `/to-tickets`, then `/afk`.
For a huge or foggy effort, start with `/wayfinder`; its children later route
back into `/start`, `/to-spec`, `/to-tickets`, `/afk`, or `/hitl`.

## 2. Route By On-Ramp

- **Incoming bugs, requests, or executable ticket readiness** -> `/triage`, then `/afk` once Tickets become
  ready for agents. `/triage` owns the acceptance-criteria lint for `ready-for-agent` candidates; `/red-doctor` reports the same check read-only when auditing queue health.
- **A bug you can reproduce or diagnose now** -> `/diagnose`; if the user is
  only reporting a bug for later, use `/report-bug`.
- **A parked human decision** -> `/hitl`; if the blocker is resolved and the
  Ticket only needs queue promotion, use `/retake`. A `quarantine` Ticket is
  still owned by the Issue curator; route it to `/hitl` only after the bounded
  curator re-checks have changed it to `ready-for-human`. When coding may run but
  merge must wait, `/hitl` records an explicit merge hold in the Issue body,
  requeues the Ticket, and later removes that hold only on maintainer release.
- **A manual implementation slice** -> `/implement`, using `/tdd` for the build
  loop and `/code-review` before handing the branch to `/retake`.
- **Validation or visible confirmation** -> `/verify`; for browser-visible state,
  pair it with `/ground-truth`.
- **Writing or editing an agent-read document** -> `/writing-for-agents`,
  including a `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, or reference reached through
  a context pointer.
- **Operational reports** → for a period report (`/daily-review`) or skill scorecard
  (`/audit-skills`), explain that the corresponding MCP routes refuse calls in
  this runtime. Check [tool availability](../afk/MCP.md#which-tools-answer-today-4113)
  before routing other operational reports. For rsp usage use `/red-gains`, and
  for repository context use `/context`.
- **Host daemon status, provisioning, policy, or lifecycle** -> `/redskilled`.
  It reads the daemon's socket, version, registrations, Workers, ceilings, and
  setting origins; provisions the daemon-owned home; edits host policy; and
  configures named personal or GitHub App credential backends. A Project may
  select one public profile name in tracked config, while every token, App fact,
  and PEM path stays on the `/redskilled` host-policy route. `/dashboard` stays the
  route for this repository's queue health, while `/red-statusline` owns the
  one-line host adapter.
- **"What is the Worker on issue N doing, or why did it never start?"** ->
  `/redskilled <n>` (or `/redskilled #<n>`). The numeric argument selects the
  same skill's read-only debug entry: it resolves the issue to its Worker(s)
  through the `rs_dev` MCP and the documented lane fallback, then writes a
  self-serve dossier — fiche, event sequence, log excerpts with full paths, and
  a diagnosis naming the operator's next commands — to
  `.red/tmp/diagnostics/redskilled-debug-<n>-<timestamp>.md`. A Worker the
  daemon refused at birth still gets one. Reconstructing the Ticket's *work*
  state instead — PRs, branches, worktrees, blocker — stays with `/retake`.
- **A superseded-engine warning** -> call the rs_dev `reconcile_engine` tool
  (MUTATING) named by the warning, then retry the dispatch. It warms the
  published engine into the stable cache path and re-points a standing
  registration in one operation; no separate plugin name, version lookup, or
  re-registration is required.
- **Operating project execution** → `/afk` for the tracked queue, `/go` for a single approved demand. Both use the `rs_dev` MCP. Check availability in [the AFK tool table](../afk/MCP.md#which-tools-answer-today-4113). Use `status` or `project_status` for a read of the current project. Route host process and budget questions to `/redskilled`.
  A merge-queue ejection, or a clean fleet PR found outside the queue, belongs
  to AFK's automatic `current.kind=repair` Worker lane; route to `/hitl` only
  after that lane attaches a genuinely semantic queue failure to the owning
  Ticket. A mechanical ejection is not a `/retake` or human-requeue task.
  Human-attached `/go` and scout dispatches skip a saturated AFK line through
  the host's bounded interactive reservation; route its default, host override,
  and slot-surface accounting to `/go`.
- **Carrying one effort end to end** -> `/manager`. It is the liaison over the
  lanes above, not a replacement for them: `$dev:manager <intent>` starts or
  continues an effort and `manager status` renders its brief. Routing and
  dispatch still land on `/afk`, `/go`, and the planning on-ramps.
- **Design uncertainty** -> `/prototype`; if the uncertainty is too broad for
  one throwaway answer, use `/wayfinder`.
- **The last reply did not land** -> `/what`. It re-pitches that reply so it
  stands on its own, in plain human language and the owning
  `.red/contexts/<name>/CONTEXT.md` vocabulary, without starting a new
  investigation.
- **How does X work / is this the right layer** -> `/how`. It explains a
  subsystem with parallel explorers and a synthesizing explainer, and on
  request critiques the architecture with an independent panel. `/context`
  builds the whole context stack; `/how` answers one question.
- **A prose surface reads AI-generated** -> `/unslop`. It cuts the AI tells
  from a draft, doc, or PR body and gives it a human voice, preserving the
  meaning.
- **The needed knowledge belongs to another person** -> `/to-questionnaire`.
  It asks who will receive the questionnaire and what must come back, then writes
  the questions for that recipient; it does not interview the user about the
  missing subject knowledge.
- **A setup or cutover has human-only steps** -> `/wizard`. The agent performs
  the automatable work directly and generates an interactive Bash guide for
  browser actions, credentials, secrets, or confirmations only a human can do.
- **Corpus knowledge graph requests** -> memory plugin surfaces. For "build a
  knowledge graph of this repo", "query the graph of these docs", or similar,
  use `/memory:init` in graph mode when needed, then `/memory:ingest` to graph
  the corpus, `/memory:view` or `memory docs reference-graph` to inspect it,
  `memory communities` / `memory dashboard` / `memory capabilities` for analysis
  reports, and `/memory:export` for a self-contained bundle.

## 3. Answer With The Route

Return the smallest useful flow, in order. Name the first command to run and the
handoff condition for the next command.

Use this form:

```text
Route: /first -> /second -> /final
Start with: /first
Why: <one sentence>
Next handoff: <what must be true before the next command>
```

</what-to-do>

<supporting-info>

## Where to look for an operational detail

| Question | Owner and reference |
| --- | --- |
| Which calls control the queue (`drain`, `project_stop`), dispatch a demand (`worker_dispatch`), reset a project (`project_reset`), or access standing orders (`standing_orders_show`, `standing_orders_append`)? | `/afk` → `plugins/dev/skills/engineering/afk/MCP.md`. The table records availability per verb. |
| When does a worker slot release? Which standing runner and target, validation moments, appraisal floor or review policy apply? | `/afk` → `plugins/dev/skills/engineering/afk/docs/CONFIG.md`. For worker instructions and GitHub reads, use `afk/docs/HANDOFF.md` and `afk/AGENT-PROMPT.md`. |
| Where do a parked ticket, landing handoff, repeated verdict failure or after-fork reversion go? | `/afk` → `afk/SKILL.md` and its troubleshooting guide below. A human decision belongs to `/hitl`. |
| Which model tier, tag scope, verification label or release convention should the repo adopt? | `/red-setup` → `plugins/dev/skills/engineering/red-setup/INTERVIEW.md`, `red-setup/triage-labels.md` and `plugins/dev/skills/engineering/red-setup/config-template.yaml`. The `release.*` contract and Version surfaces are covered in `red-setup/WORKFLOWS.md`. |
| Why was a one-off worker held or why did it fail to boot? | `/go` owns interactive admission and its troubleshooting guide covers disposable boot failures. |
| How does the terminal display daemon state? | `/red-statusline` → `red-statusline/HOST-NOTES.md`. |

Implementation paths below are in the sibling `reddb-io/redskilled` checkout:

- **Host budgets and GitHub custody** → `apps/redskilled/src/acp-budget.ts`, `apps/redskilled/src/github-gateway.ts` and `apps/redskilled/src/acp-github.ts`.
- **Project adapters and tool routing** → `apps/redskilled/src/acp-client.ts`, `apps/plugin-dev/src/project-acp-adapter.ts` and `apps/plugin-dev/src/core/mcp-tool-routing.ts`.
- **Path-triggered briefs** → `scripts/lib/path-briefs.mjs`, `apps/plugin-dev/src/core/path-brief-hook.ts` and `apps/host-opencode/src/hooks-to-events.ts`. Hook declarations live in this content repo under `plugins/dev/hooks/`.
- **Engine reconciliation** → `apps/plugin-dev/src/runtime/reconcile-engine.ts`.

Troubleshooting references registered by owner:
`/afk` -> `plugins/dev/skills/engineering/afk/TROUBLESHOOTING.md`;
`/go` -> `plugins/dev/skills/engineering/go/TROUBLESHOOTING.md`;
`/hitl` -> `plugins/dev/skills/engineering/hitl/TROUBLESHOOTING.md`;
rsp -> `apps/rsp/docs/TROUBLESHOOTING.md`.

Cross-plugin capability route: `corpus-to-knowledge-graph` lives in the
`memory` plugin. Route by the capability description, not by implementation
vocabulary: corpus ingest goes through `/memory:ingest`; graph inspection goes
through `/memory:view`, `memory docs reference-graph`, and
`memory communities`; analysis surfaces include `memory dashboard` and
`memory capabilities`; portable snapshots go through `/memory:export`.

## Standalone And Maintenance Routes

- `/guard-process-birth` and `/guard-serialization` declare file patterns for Worker and serialization changes. Their rules apply to those files. Check the host hook registration before relying on automatic delivery.
- `/red-doctor` checks RedSkills adoption drift, including whether this router still
  covers the registered skill set, reports/fixes ADR 0098 tmp janitor hygiene, and
  runs the shared operational probe registry that fleet boot also consumes. It
  also reports both detection-only runtime censuses: the process census counts
  active Worker units, daemon-held Workers, stamped orphans, unstamped suspects,
  and dump files (inspect it directly with `npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled reap --report`);
  the lane census reports registered project and host TOONL bytes/lines against
  their ceilings, unregistered lanes, and dead-pid temps,
  and compares configured Validation moment declarations with the lifecycle
  engine registry, so a schedule key the engine would ignore is visible before
  a drain. It also
  reports a project registration that lapsed while executable work remains queued;
  recovery belongs to the daemon's AFK runtime belt. The host toolchain
  drift routes here too: it checks `gh >= 2.47.0` and pinned `tq` read-only, while
  `/red-doctor --fix` gates the user-level asdf upgrade and canonical tq installer.
- `/red-gains` reports whether rsp is paying for itself: latency, throughput,
  token savings, command-family winners, and degradation health from telemetry;
  use `apps/rsp/docs/TROUBLESHOOTING.md` for rsp hook silence, resident/store,
  and store-growth incidents.
- `/red-setup` and `/red-statusline` are setup/adoption routes, not
  feature-work routes. `/red-setup` owns `.red/config.yaml` authoring through its
  shipped config template and post-write loader check, including inspection and
   human confirmation of `plugins.dev.afk.setup` when a repository's package or
   hook manager determines how fresh AFK Worktrees install dependencies, plus
   package-manifest harness discovery and confirmation of the proposed
   `plugins.dev.afk.validation` schedule. Immediately after that schedule it owns
   the Release standard interview and the confirmed top-level `release.*` block;
   runtime release behavior belongs to the release engine, not the router.
- Execution-daemon operation is a host route, not a feature-work one:
  diagnose through the `rs_dev` MCP's read-only `status {scope: host}` first; no
  redskilled tool provisions or reclaims the host.
  `/redskilled` owns provisioning, host policy, status, and lifecycle;
  `/red-doctor` (check 24) reports whether the host is provisioned. The daemon's
  home `~/.red/redskilled/` and host policy file `~/.red/config.yaml` belong to
  the daemon (ADR 0130 Amendment 2). `/red-setup` only calls that provisioner
  while setting up a repository because its own `.red/` authority is
  repository-scoped.
- TOON/TOONL operational reader changes are documentation-maintenance work:
  `/red-setup` owns the pinned `tq` host binary, `/red-doctor` verifies it, and
  `/afk` owns the lane-reading examples.
- `/retake` reconstructs one Ticket's real state — PRs, branches, worktrees,
  uncommitted work, blocker, and retained **Session evidence** — then acts on it:
  requeue into `ready-for-agent`, adopt a hand-done branch through the no-agent
  gate, or hand off to `/hitl`.
- An on-fire Ticket carries the `priority:urgent` label; the `/afk` queue
  promotes it ahead of every `--spec` / `--issues` filter.
- `/adr-editor` is the proposal-driven reverse grill over the active `.red/adr/`
  collection. It ranks active ADR clusters, recommends where to start, and works
  one cluster per PR. Inside that cluster it confronts each ADR with code, tests,
  documentation, and newer ADR evidence, then presents P01, P02, and so on — one
  proposal per turn — until every active record has an explicit disposition.
  Accepted proposals accumulate behind one full-text/diff preview and one
  destructive-batch confirmation; all eleven ADR operations remain available.
- `/model-tier-policy` answers runner/model tier choices; `runner_list` and
  `runner_detect` on the `rs_dev` MCP answer which backend a host resolves to.
- `/zoom-out`, `/research`, `/handoff`, `/ff`, and `/reflect` are understanding
  or productivity routes that feed the main flow.
- `/branch-lock`, `/git-guardrails-claude-code`, `/migrate-to-shoehorn`, and
  `/setup-pre-commit` are targeted utility routes.
- `/code-review` is the two-axis diff review; hand-worked landing routes through
  `/retake`.
- `/improve-codebase-architecture` explores structural changes across the codebase.
- `/resolving-merge-conflicts` handles conflicting changes during a merge or rebase.
- `/curate` is the interactive skill archive route.

</supporting-info>
