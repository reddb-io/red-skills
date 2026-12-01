## Debug a Worker by issue

**The dossier is for the operator, not for you.** Write it so the user can keep digging after you stop: every claim carries the evidence it rests on, every open question carries the exact command that answers it. Never end the flow with a summary in chat only — the file is the deliverable.

**A dead Worker still gets a dossier.** A Worker refused at birth produced no agent rounds, so the daemon's refusal line and the death evidence *are* the content. Never report "nothing to debug" when the answer is "it never started, here is why".

1. **Resolve the issue to Worker(s) — tool surface first, lanes second.** Ask the
   `rs_dev` MCP before touching a file:

   - `status { scope: "worker", live_only: false }` — the Worker vitals records.
     Each record's `number` is the issue it holds, so the resolution is a filter
     over that answer. Keep every record whose `number` matches the argument.
   - The [MCP availability table](../afk/MCP.md#which-tools-answer-today-4113) marks `claim_status`, `history` and `events_since` as refused. Use the lanes below for past claims and history.

   Then read the lanes for whatever the tools could not answer — a Worker the
   daemon refused, a Worker from before the current daemon, or any run at all
   when the MCP is unreachable:

   ```bash
   ls -d .red/tmp/workers/*/<issue>
   grep -l ",<issue>," .red/tmp/workers/*/worker.log.toonl
   grep -E "worker-(birth|death|refused)" ~/.red/redskilled/redskilled.log.toonl
   ```

   **The directory glob is the authoritative answer; the grep is the widener.**
   The Worker id is the directory between `workers/` and the issue number, so
   the first command names exactly the Workers that ran the issue. The second
   also matches a log that merely *mentions* the number in narration, so treat
   any id it adds as a candidate to confirm against a `worker.claimed` row
   before you write it into the dossier. Match the daemon's lines to a Worker by
   `worker_id`, and confirm the project by
   `workspace_path` — the daemon log is host-scoped and holds every project's
   lines. **Resolve every Worker that touched the issue, not just the newest**: a
   requeued Ticket has more than one, and the failure is usually in the earlier
   one. Write one dossier covering all of them, ordered oldest first.

2. **Open with the fiche** — a header the operator can read in ten seconds:
   issue number, title, and GitHub link; PR number, branch, and link when one
   exists; project label; Worker id; runner, model, and effort; bundle version;
   started-at; pid; last heartbeat and its age; and the `loc_added` /
   `loc_removed` and token counters. **Each field has one owner — read it there.**
   Issue, title, runner, model, and effort come from the Worker's own
   `worker.claimed` and `worker.routed` rows; project label, pid, cgroup unit,
   and the host-side log path come from the daemon's `worker-birth` row; the
   counters come from the Worker vitals record. **State the phase in plain words, never as a
   bare enum** — "waiting for the merge poll, 127 of 180, against a PR whose test
   check is red" says what `landing` hides, and "dead at boot:
   refused-over-worker-ceiling" says what an empty vitals row hides. When a field
   has no answer, write `unknown` and name the surface that would have carried
   it; a silently missing field reads as a zero.

3. **Digest the event sequence** — one chronological table of the Worker's life,
   built from the `worker.*` kinds in its log merged with the daemon's
   admission, refusal, birth, and death lines for that Worker id. Keep every
   timestamp; drop the payload noise. The sequence must show the shape of the
   run — born, setup, agent rounds, push, gate, landing heartbeats, park or
   death — so a stall is visible as the gap between two adjacent rows.

4. **Quote the load-bearing log excerpts** — three of them, raw: the boot lines,
   the last agent activity, and the last twenty lines of the Worker log. **Print
   the full paths beside every excerpt**, because an excerpt the operator cannot
   widen is a dead end. Redact absolute home paths, tokens, and session
   identifiers as you copy.

5. **Close with the self-serve diagnosis** — the section the operator actually
   acts on. Say what the current phase means, whether the Worker is stuck and on
   what evidence, and what the evidence says about why. Then list the exact next
   moves the operator can run. Use the `rs_dev` MCP's `status` read or a
   query against the relevant lane to gather more evidence. Check recovery verbs
   against the [MCP availability table](../afk/MCP.md#which-tools-answer-today-4113)
   before recommending one. For a refused verb, record the blocker.
   **Recommend, never execute**: this entry is read-only, so a recovery verb
   belongs in the dossier as a line to run, and the operator decides.

6. **Write the file and print its path.** The dossier goes to the registered
   diagnostics lane as
   `.red/tmp/diagnostics/redskilled-debug-<issue>-<timestamp>.md`, with the
   timestamp from `date -u +%Y%m%dT%H%M%SZ`. Create the lane directory if it is
   absent — it is a registered `.red/tmp/` lane and gitignored. Print the path as
   the last thing you say, and keep the chat summary to a couple of sentences;
   the file carries the detail.

## Where the evidence lives

| Surface | Path | What it answers |
| --- | --- | --- |
| Worker log | `.red/tmp/workers/<worker-id>/worker.log.toonl` | Everything the Worker did: lifecycle, stdout, narration, waits, heartbeats |
| Worker workspace | `.red/tmp/workers/<worker-id>/<issue>/` | The run's scratch; `worktree/` is the git checkout |
| Gate artifact | `.red/tmp/workers/<worker-id>/<issue>/validation.jsonl` | What the merge gate ran and what it returned |
| Liveness anchor | `.red/tmp/workers/<worker-id>/liveness.toonl` | Whether the process was alive, independent of narration |
| Host-side stdout | `.red/tmp/logs/<yyyy-mm-dd>/worker-<worker-id>.log` | The raw stream the daemon redirected; its exact path is the `log_path` on the `worker-birth` row |
| Safety log | `.red/tmp/diagnostics/<worker-id>.log` | Process-safety installation and signal handling |
| Daemon log | `~/.red/redskilled/redskilled.log.toonl` | Typed Worker lifecycle, drift, heal, refusal, and daemon-stop records, host-scoped |
| Daemon deaths | `~/.red/redskilled/state/deaths/deaths.toonl` | The daemon's own exit evidence |
| Checkout deaths | `.red/state/deaths/deaths.toonl`, `.red/state/deaths/attributions.toonl` | Launcher and Worker death evidence, with sender attribution |

All of these are TOONL: a segment header declares the columns once and the rows
follow positionally, so read the nearest preceding `[]{...}` header before
interpreting a row. A crash-truncated tail is valid TOONL, not corruption.

## Worker log kinds worth reading

- **Birth and routing** — `worker.claimed` (issue and title), `worker.routed`
  (runner, model tier, effort), `worker.run-started`, `worker.pid`,
  `worker.validation_schedule` (which validation moments are declared),
  `worker.steered` (the handoff path), `worker.implementer-environment`.
- **Progress** — `worker.log` (the narration stream), `worker.heartbeat`,
  `worker.agent`, `worker.subagent_started` / `worker.subagent_heartbeat` /
  `worker.subagent_finished`, `worker.state`.
- **Waiting** — `worker.gate_wait` and `worker.lock_wait` carry a declared
  wait's subject, deadline, and escalation; `worker.landing_heartbeat` carries
  the landing `phase`. A long run of identical landing heartbeats is the exact
  shape of a merge poll that will not converge.
- **Ending** — `worker.validated`, `worker.completed`, `worker.landed`,
  `worker.blocked` (with its `outcome`), `worker.park_loop_detected`,
  `worker.session-error`, `worker.reseeded`.

## Daemon events worth reading

Every row is a flat TOONL record with `version`, `ts`, and the stable `kind`
discriminator. `event` is the one-release compatibility alias for `kind`; new
queries use `kind`. Worker rows also carry `worker_id`, `project_label`, `pid`,
`workspace_path`, `log_path`, `isolated`, `unit`, `memory_high`, `memory_max`,
and `cpu_weight`. Fields that do not apply to a kind are `null`, never omitted,
so one segment header remains valid for the complete vocabulary.

| `kind` | Kind-specific fields |
| --- | --- |
| `worker-birth` | `admission_verdict`, `fork_sha`; the common placement and budget fields describe what the host admitted |
| `worker-activity` | `phase`, `step`; appended only when either published value changes |
| `worker-drift` | `fork_sha`, `base_head_sha`, `base_commits_ahead`; one stamp when the daemon's refreshed comparison changes |
| `worker-heal` | `heal_kind` (`mechanical-regeneration`) and `detail` |
| `worker-death` | `detail`, `exit_code`, `signal`, `reason` |
| `worker-budget-kill` | `detail`, `exit_code`, `signal`, `reason`; distinct from ordinary death so host-pressure terminations are countable |
| `demand-refusal` | `project_label`, `detail`; no Worker existed, so `worker_id` is the synthetic `demand:<project>` key |
| `daemon-stop` | `reason`, `detail`, `signal`; `worker_id` uses the synthetic `daemon:<pid>` key |

The admission vocabulary carried by `admission_verdict` is `admitted`,
`admitted-interactive-reservation`, `refused-over-worker-ceiling`,
`refused-over-memory-ceiling`, `refused-over-interactive-reservation`,
`refused-unreachable-trunk-remote`, and `refused-unaccountable-budget`.

### Worker phase, activity, and clock vocabulary

`phase` is the Worker's place in the macro pipeline; `step` is the activity it is
performing now. Rows make the distinction grammatical and positional:
`coding 2/5 · reading`. The bar beside it is the same position drawn visually.

| Phase | Position | Meaning |
| --- | --- | --- |
| `setup` | 1/5 | Preparing the attempt and isolated worktree |
| `coding` | 2/5 | Agent-owned implementation work |
| `validating` | 3/5 | Checking the completed implementation |
| `merging` | 4/5 | Landing the validated branch |
| `done` | 5/5 | Terminal success |

Landing sub-phases (`gate`, `push-pr`, `merge`, and `cascade`) occupy the fourth
position too. `blocked` is terminal but outside the successful five-position
pipeline, so it has no ordinal.

Steps are present-participle activities. These are display values; older internal
state nouns are translated by the project publisher before a `worker-activity`
event reaches the daemon.

| Step | What is happening |
| --- | --- |
| `preparing` | Setting up the current phase |
| `reading` | Reading existing code during `coding` |
| `searching` | Searching the codebase |
| `editing` | Changing implementation or tests |
| `testing` | Running tests |
| `typechecking` | Running a type checker |
| `linting` | Running a linter or formatter check |
| `building` | Building or compiling |
| `committing` | Creating a commit |
| `pushing` | Pushing a branch |
| `reviewing` | Reviewing finished work during `validating` |
| `landing` | Advancing the landing operation |

Every Worker row carries three named clocks derived against the payload's single
`generated_at` instant: `age=` is process age, `phase=` is time in the macro
phase, and `idle=` is time since LOC or commit movement. Activity changes do not
reset any of them. A 30-minute no-progress stall therefore shows at least
`idle=30m0s` even if the Worker continues alternating between reading and tests.

### Canonical `tq` recipes

Use `tq` directly on the daemon's TOONL lane; there is no report verb and no
separate metrics file. Replace the fixture date and Worker id with the instant
and Worker being investigated.

Today's performance — the chronological host facts since UTC midnight:

```bash
tq -p toonl -o json -c 'select(.ts >= "2026-08-05T00:00:00.000Z") | {ts: .ts, kind: .kind, worker_id: .worker_id, project_label: .project_label, phase: .phase, exit_code: .exit_code}' ~/.red/redskilled/redskilled.log.toonl
```

One Worker's story:

```bash
tq -p toonl -o json -c 'select(.worker_id == "wDOCS") | {ts: .ts, kind: .kind, phase: .phase, step: .step, base_commits_ahead: .base_commits_ahead, heal_kind: .heal_kind, exit_code: .exit_code}' ~/.red/redskilled/redskilled.log.toonl
```

Drift and mechanical-heal counts over the selected lane:

```bash
tq -p toonl -o json -c --slurp '{drift: map(select(.kind == "worker-drift")) | length, heals: map(select(.kind == "worker-heal")) | length}' ~/.red/redskilled/redskilled.log.toonl
```

## Dossier shape

Follow `/handoff`'s document conventions — hand over context, not content;
reference artifacts rather than reproducing them — with the sections adapted to
this dossier:

```markdown
# redskilled debug — issue #<n> — <UTC timestamp>

## Fiche
| Field | Value |
| --- | --- |
| Issue | #<n> — <title> — <link> |
| PR / branch | <#pr and link, or "none"> |
| Project | <project label> |
| Worker | <worker-id> (pid <pid>, unit <unit>) |
| Runner | <runner> / <model> / effort <effort> |
| Bundle | <version> |
| Started | <iso> |
| Phase | <plain-words state> |
| Last heartbeat | <iso> (<age> ago) |
| Progress | +<loc_added>/-<loc_removed>, <tools_called_count> tools, <input+output> tokens |

## Event sequence
| When | Source | What happened |
| --- | --- | --- |
| <iso> | daemon | worker-birth ... |
| <iso> | worker | worker.claimed ... |

## Log excerpts
### Boot — `<path>`
### Last agent activity — `<path>`
### Last 20 lines — `<path>`

## Diagnosis
<what the phase means, whether it is stuck, what the evidence says about why>

## Next moves
1. <exact command or redskilled tool call> — <what it answers or repairs>

## References
- <path-or-url>: <one-line description>
```

## Known gap: no issue-keyed resolver

No redskilled tool takes an issue number and returns the Worker(s) that ran it. The
tool answers are Worker-keyed, so resolution is a client-side filter over
`status { scope: "worker", live_only: false }` and the recorded lanes. A Worker
the daemon refused may have no vitals record. The daemon lane records the refusal. This
entry documents the fallback rather than adding a verb; a future slice may key
the resolution in the tool surface.
