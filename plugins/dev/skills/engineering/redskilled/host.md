## Operate the host daemon

1. **Read status before changing it** — run both read surfaces:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled provision --check
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled host-state
   ```

   The provisioning audit says whether the daemon answers and names its socket.
   `host-state` says the running `daemon_version`, standing `registrations`, live
   `workers`, and the resolved `ceiling`. Read `worker_source`, `memory_source`,
   and `validation_source` beside the values; each is `flag`, `environment`,
   `home-config`, or `derived-default`. If `host-state` cannot contact a daemon,
   continue to provisioning rather than treating an empty machine as healthy.

   For a process-growth or crash-dump incident, read the detection-only census:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled reap --report
   ```

   It counts active Worker units, daemon-held Workers, stamped orphans,
   unstamped suspects, and dump files while performing no adoption, signalling,
   or deletion. Run `reap` without `--report` only after the operator approves
   an immediate stamped-orphan sweep; unstamped suspects and dump files remain
   report-only in either mode.

2. **Provision through the one owner** — on a fresh machine, run:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled provision --workspace host
   ```

   This calls `provisionRedskilledHome`, the only authority allowed to create
   `~/.red/redskilled/`, creates the initial `~/.red/config.yaml` template when
   absent, **installs the always-on OS service and starts the daemon through
   it** (ADR 0150 §4), and prints the audit. Never replace this step with a bare
   `mkdir ~/.red` — call the owner. Pass `--no-unit` only when the operator has
   asked to keep whatever service arrangement the host already has.

3. **Configure the machine policy** — edit the existing home file at
   `~/.red/config.yaml`, preserving unrelated operator settings, and set the
   required values under the exact `plugins.dev.redskilled` mapping:

   ```yaml
   plugins:
     dev:
       redskilled:
         worker_ceiling: 6
         memory_ceiling: 8G
         validation_ceiling: 2
   ```

   **There is no idle knob, because the daemon is always on** (ADR 0150 §4). It
   holds the session until an operator, a signal or a published replacement takes
   it; a host whose daemon left by boredom handed the next client's bundle the
   choice of which daemon the machine runs (ADR 0143).

   Resolution is `serve flag > environment > home config > derived default`.
   Keep these keys in the home config only: a project's `.red/config.yaml` may
   ask for Workers, but it may not redefine the machine's limit.

   **Credentials are named daemon-owned profiles.** The compatibility profile
   is `personal`; it resolves `REDSKILLED_HOST_TOKEN`, `GITHUB_TOKEN`,
   `GH_TOKEN`, then `gh auth token`. An operator may declare several personal or
   bring-your-own App profiles in the SAME host file:

   ```yaml
   plugins:
     dev:
       redskilled:
         github_profiles:
           personal:
             kind: personal
           engineering:
             kind: github-app
             app_id: "4575633"
             installation_id: "153309957"
             private_key: ~/.red/redskilled/credentials/engineering.pem
   ```

   Walk the operator through it in this order, and stop at the first step that
   cannot be completed rather than writing a half-declaration:

   1. **Create the App** under the account that owns the repositories (an
      organisation for shared work), granting Issues, Pull requests and Contents
      as read & write, Metadata as read, and **Workflows as write** — the one
      that is easy to miss, and without it a Worker touching `.github/workflows`
      is refused at push.
   2. **Generate a private key**, and place the `.pem` under the daemon's home
      with owner-only permissions. It never belongs in a repository.
   3. **Install the App** on the account and choose its repositories. An App
      that exists but is installed nowhere has no bucket and cannot be used.
   4. **Read the installation id back** rather than transcribing it: the App's
      own installations listing names it, and a wrong id fails as an
      authentication error far from its cause.
   5. **Declare the profile** above, all three App keys together. A partial
      profile is refused when selected.
   6. **Bind the tracked Project** by placing only the public name in its
      `.red/config.yaml`:

      ```yaml
      plugins:
        dev:
          github:
            credential_profile: engineering
      ```

   Never place a token, PEM, App id, installation id, or private-key path in
   Project config. `redskilled` re-resolves personal credentials and reads the
   daemon-local PEM when used, then mints the App installation credential
   internally. ACP clients, MCP clients, and Workers receive none of it.

   An explicit profile is fail-closed. Unknown profiles, missing or invalid
   credentials, and scope mismatches return typed secret-free ACP refusals; an
   App profile never falls back to `personal`. Several profiles may coexist,
   with separate cache, budget, and authorization domains.

4. **Restart and adopt — only once a verb is actually needed** (read *The daemon
   upgrades itself* below before this step; a daemon that merely trails the
   registry needs nothing from you). Stop the daemon through its reporting verb:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled stop
   ```

   Read the survival report before continuing. Workers are init-system units and
   survive the daemon stop: this is a restart, never an evacuation. There is no
   standalone `start` verb, and **no client ever starts the daemon** — a client
   that finds none fails closed with the repair hint — so start the successor
   through the same idempotent provisioning command:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled provision --workspace host
   ```

5. **Confirm adoption from the successor** — read the live daemon again:

   ```bash
   npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled host-state
   ```

   Finish only when the configured value is present and its source is
   `home-config` — for `worker_ceiling`, confirm `ceiling.worker_count` and
   `ceiling.worker_source: home-config`. A `flag` or `environment` source means
   a higher-precedence declaration still overrides the home policy; remove or
   change that declaration, repeat the restart, and read back again.

## The daemon upgrades itself — read the clock before reaching for a verb

**A daemon one version behind a fresh publish is not a fault; it is a daemon
that has not looked yet.** `redskilled` replaces itself. A busy daemon re-reads
the registry every fifteen minutes (`DEFAULT_REDSKILLED_REPLACE_CHECK_MS`), a
starting one looks once at boot, and an idle one asks once at the idle boundary
before it leaves. A publish therefore reaches the machine on its own, and the
operator's part is usually to wait one interval and read again.

**A replacement is a restart, never an evacuation.** Workers are init-system
units (ADR 0130 rule 5), so they outlive the daemon that asked for them and the
successor re-attaches by unit name. Nothing is stopped, drained, or re-queued —
a version change is not a reason to protect running work.

**The version a daemon reports is the version it RUNS.** `host-state`'s
`daemon_version` is the running process; the published answer is carried beside
it and never folded in. A daemon that substituted the resolved version for the
running one would report a healthy zero skew while every Worker boot-halts.

**A major boundary is held on purpose, and the hold is SAID.** The resolver
adopts only inside the running major, but it still reports the newest published
version whatever its major, states that not adopting it is deliberate, and names
the step that crosses it. A stated refusal is a decision; a silent one is a bug.

### Do not stop a daemon that is merely behind

**`stop` is for a WEDGED daemon, never a BEHIND one.** Read `request_health`
first: a daemon answering its own socket in single-digit milliseconds needs no
verb from you.

- ✅ **Do** wait one replace interval after a publish, then re-read `host-state`.
- ✅ **Do** run the `unit install` → `stop` → `provision` sequence when the
  daemon is genuinely stuck: it accepted a stop and did not exit, or its socket
  stopped answering within the ready window.
- ✅ **Do** reach for `systemctl --user restart redskilled.service` when a stop
  was accepted but the process is still alive holding a dead socket. The
  successor adopts the surviving Workers and the standing registrations.
- ❌ Do **not** reach for `stop` because `daemon_version` trails the registry
  minutes after a publish. A HEALTHY daemon can accept the stop, fail to finish
  its bounded drain, and leave a live process holding a socket that no longer
  answers — turning a machine that would have healed itself into one that needs
  a manual `systemctl` restart.
- ❌ Do **not** read a pinned `ExecStart` as proof the upgrade is broken. The
  replacement WRITES that pin so its successor sticks, so a pin naming the old
  bundle on a daemon that has not looked yet is the state *before* the look, not
  evidence the look will fail. A pin outlives its daemon only when the daemon
  wedged before it could replace itself — which is a wedge to cure, not a pin to
  fight.

## `rsk=unregistered` is a producer state, not a connection state

**The statusline's `rsk=` token reports the Statusline Lifecycle, never the
daemon's health.** `unregistered` means the socket ANSWERED and nothing is
registering this repository — the daemon is up and no producer holds a
registration here. It is distinct from `connecting` (probe in flight),
`registering` (handshake in flight), and `bedrock-only` (probe disabled or
unreachable). A `live` read renders no token at all, so silence is the healthy
state. The read path only probes and never spawns the daemon, so the token is a
report, never a repair.

**A registration is a producer's LEASE, not a property of the repository.** It
appears when a producer starts and ends when that producer dies, so a repo whose
supervisor exited reads `unregistered` correctly. A stale pid file under
`.red/tmp/supervisors/default/` is the residue of that death, not its cause.

**A registration that outlives its session is DECLARED, never inferred.** A
`drain` carries the work it wants drained and registers it, and saying the same
thing twice keeps the record already held rather than failing — which is what
makes the reconnect survive a daemon restart, a plugin reload and a reboot. A
repo that declares a standing drain states it here:

```yaml
plugins:
  dev:
    afk:
      standing:
        runner: codex
        target: 2
```

Both keys are required (`afk.standing.runner`, `afk.standing.target`), and the
target must be a positive integer; anything else resolves to no standing drain
and the resident has nothing to keep alive. **There is deliberately no product
default.** A standing drain means the host births Workers in that repo on its
own, so a machine-wide default would start draining every enabled checkout
without anyone asking. Absent the block, the registering verb is `project_start`
(`/afk fleet`), and its registration dies with the producer it belongs to.

## Scope Boundary

`/redskilled` is per-machine: it owns the daemon home, host ceilings, status,
and lifecycle. `/red-setup` is per-repository: it is the only authority allowed
to create a checkout's `.red/` and enable plugins there. Route repository setup
to `/red-setup`; route host daemon operation here.

**GitHub credential backends are machine-scoped, so they are configured here.**
A Project may select one public profile name in tracked config, but it has none
of the profile's token, PEM, App id, installation id, or private-key path. A
`/red-setup` run that meets an operator wanting a new backend routes them to this
skill rather than writing credential material into a checkout.

The debug entry is scoped the same way — it explains one Worker's process life
from the daemon's and the Worker's own records. Queue health across the backlog
stays with `/dashboard`, reconstructing one Ticket's *work* state (PRs,
branches, worktrees, blocker) stays with `/retake`, and a parked human decision
stays with `/hitl`. The dossier names those routes; it does not perform them.

Use the ADR 0091 npm direct-run form for every daemon operation. The published
binary is `red-skills-redskilled`; `redskilled` is only the daemon's name, and a
bare invocation is not installed on an operator's machine by default.

## GitHub budget gate — off by default, opt-in by config

**The quota belongs to the operator, so nothing is refused on budget posture.**
By default no read or write is blocked, deferred, or held waiting for a fresh
balance: if you want to spend the whole token, the client lets you. What stays on
in both modes is the *telemetry* — the balance-history lane, the spend ledger and
the rate-limit reporting all keep recording. The gate controls exactly one thing:
whether an observation is allowed to become a refusal.

**Turn it on with `github.budget_gate`.** The key is read from the project's
`.red/config.yaml` first, then the operator's host `~/.red/config.yaml`; the
env var `RED_GITHUB_BUDGET_GATE` overrides both for a single run. Anything other
than `on` — including an absent key and an unparseable file — is `off`, because a
typo must never be the thing that starts refusing your own reads.

```yaml
# .red/config.yaml (this project) or ~/.red/config.yaml (this machine)
github:
  budget_gate: on
```

**Turn it on when you share one token across projects and want the claim to
outlive the convenience reads** — with the gate on, a pool inside its reserved
band refuses convenience reads first and keeps admitting the claim, a landing and
a finishing Worker's closing comment. Leave it off for a token you alone spend.
