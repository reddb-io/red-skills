# Setup RedSkills Write Contract

## Confirm and edit

Show the user a draft of:

- The `## Agent skills` block to add to whichever of `CLAUDE.md` / `AGENTS.md` is being edited (see step 4 for selection rules)
- The contents of `.red/agents/issue-tracker.md`, `.red/agents/triage-labels.md`, `.red/agents/domain.md`
- The Section H development-workflow changes: `plugins.dev.lock.primary-branch: true` plus the canonical `## Development workflow` block for `AGENTS.md` and `CLAUDE.md`
- The Section E2 required-host-binary record: `host_binaries.tq.version: 0.26.2`
- The Section E3 daemon provisioning: the `npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled provision` run, and — only if the user asked for it — the text of the optional `redskilled.service` user unit
- The Section G Worktree setup facts and the exact confirmed `plugins.dev.afk.setup` command(s), including any `LEFTHOOK=0` / `HUSKY=0` opt-out
- The Section G harness inventory (package/path plus discovered `test`, `typecheck`, `lint`, and `build` scripts), CI/merge-queue evidence, and the exact confirmed `plugins.dev.afk.validation` block
- The Section G Release standard choices, detected and extra Version surfaces, and the exact confirmed `release.*` block
- The Section G1 command-guard changes if the user accepted them: the exact `command_guard` block or scoped entries that will be written to `.red/config.yaml`

Let them edit before writing.

## Write

**No-clobber rule (governs every write below).** Never overwrite, rewrite, or reorder content in a file this skill did not just create: if a target already exists, skip it, log a one-line notice, and move on — no second ask, and never `git add` on the user's behalf. Surgical merges are allowed only where a step below names them: plugin activation/rsp defaults, the user-confirmed `plugins.dev.afk.setup` authority, the exact confirmed `plugins.dev.afk.validation` schedule, the exact confirmed `release.*` block, accepted command guards/hooks, the required host-binary pin, and missing `.red/.gitignore` state-lane entries. (Copied workflow YAML is the one "ask, don't silently skip" case — diff and ask first.)

**Config-key spelling rule.** Write `.red/config.yaml` keys only in the spellings that appear in [config-template.yaml](./config-template.yaml). Folded accessor names such as root-level `dev.*` or bare `afk.*` are display/reader vocabulary only; never write them as YAML keys because folding readers may honor them while exact-key readers ignore them, creating a split-brain config.

**Pick the file to edit:**

- If `CLAUDE.md` exists, edit it.
- Else if `AGENTS.md` exists, edit it.
- If neither exists, ask the user which one to create — don't pick for them.

Never create `AGENTS.md` when `CLAUDE.md` already exists (or vice versa) — always edit the one that's already there.

If an `## Agent skills` block already exists in the chosen file, update its contents in-place rather than appending a duplicate. Don't overwrite user edits to the surrounding sections.

The block:

```markdown
## Agent skills

### Issue tracker

[one-line summary of where issues are tracked]. See `.red/agents/issue-tracker.md`.

### Triage labels

[one-line summary of the label vocabulary]. See `.red/agents/triage-labels.md`.

### Domain docs

[one-line summary of layout — "single-context" or "multi-context"]. See `.red/agents/domain.md`.
```

Then write the three docs files using the seed templates in this skill folder as a starting point:

- [issue-tracker-github.md](./issue-tracker-github.md) — GitHub issue tracker (the only option)
- [triage-labels.md](./triage-labels.md) — label mapping
- [domain.md](./domain.md) — domain doc consumer rules + layout

If the user accepted Section D, copy each standalone `red-*.yml` template the user picked from this skill folder's `workflows/` into `.github/workflows/` of the consumer repo **verbatim — keep the `red-*` filename, do not rename** (e.g. `red-skills-resource run plugins/dev/skills/engineering/red-setup/workflows/red-issues-needs-triage.yml` → `.github/workflows/red-issues-needs-triage.yml`): standalone copy-installables keep their `red-*` prefix, only reusable **callers** get renamed to `rs-*` (AFK lane below). Don't overwrite an existing file — diff and ask first. Then ensure both `needs-triage` and `runner-error` labels exist via `gh label create` if missing (`gh label create runner-error --color B60205 --description "AFK supervisor circuit-tripped; runner was misconfigured"`).

**If the user opted into the autonomous AFK execution lane** (Section D, default no), additionally:

1. Copy [`../afk/examples/rs-afk-attempt.yml`](https://github.com/reddb-io/redskilled/blob/main/runtime/plugins/dev/skills/engineering/afk/examples/rs-afk-attempt.yml) to `.github/workflows/rs-afk-attempt.yml` in the consumer repo (installed name is `rs-*`; the `uses:` ref inside still points at the `reusable-afk-attempt.yml` reusable — leave it). Don't overwrite an existing file — diff and ask first.
2. Edit `allowlist_authors` and `allowlist_label_actors` to the maintainer login(s) the user named (the trust gate; keep it short on public repos).
3. Apply the trigger choice from Section D: keep `workflow_dispatch` for a manual caller, the `issues: labeled` auto-trigger, or both. (The reusable's own `if:` gate auto-triggers on `ready-for-agent` even when only the dispatch caller exists.)
4. Set the `model:` input to the slug the user picked (e.g. `minimax/MiniMax-M3`), or leave it empty to fall back to the repo's `.red/config.yaml` model config.
5. Print the secret-setup guidance — the lane needs one OpenCode auth key; do **not** set it for them (secrets are the user's to provision): `gh secret set MINIMAX_API_KEY --repo OWNER/REPO` (or `OPENAI_API_KEY` / `OPENROUTER_API_KEY`; first set wins). **Public-repo gotcha:** if the repo is public, an *org* secret resolves empty unless its "Repository access" includes this repo — prefer a repo secret, or widen the org secret's access. Point them at [`../afk/actions-lane.md`](../afk/actions-lane.md#configuring-secrets-per-provider) for the per-provider table + auth precedence + the `model` slug.
6. Note that the lane will not fire until both a secret is set (and reaching the repo) and an issue carries `ready-for-agent` from an allowlisted actor.

Scaffold `.red/config.yaml` (Section G), writing the Section A0 activation flags
and the `rsp` opt-in block:

1. If `.red/config.yaml` already exists at the repo root, apply the named surgical exceptions: add/update the `plugins.<name>.enabled` flags to match Section A0, add/update the top-level `rsp:` defaults, write the exact user-confirmed ordered command(s) under canonical `plugins.dev.afk.setup`, and — only when each is separately confirmed in Section G — merge the exact task routes under `plugins.dev.afk.routes`, Validation moments schedule under `plugins.dev.afk.validation`, and the exact `release.*` block. Preserve every unrelated key and comment. Log `.red/config.yaml present - merged plugin activation, rsp defaults, and confirmed AFK route/setup/Validation and Release authority; left the rest as-is`.
2. Otherwise, ensure `.red/` exists (this section is the authorized creator) and copy [config-template.yaml](./config-template.yaml) to `.red/config.yaml`, then surgically edit only the template-provided values that Section A0 selected and replace the commented `plugins.dev.afk.setup` example with the confirmed command(s). Do not compose the `plugins:` block from memory: start from the shipped template and preserve its key nesting. The `rsp` block ships enabled with default retention because the hook remains strictly per-repo opt-in. The rest of the template is a fully-commented snapshot of the documented config knobs, so it stays a no-op until lines are uncommented — including `command_guard`, the three Validation moments, and `release.*`; setup is the deliberate exception because AFK must not guess dependency installation.
3. **Provision the rsp elision store.** Run `rsp setup` from the repo root. This is the supported provisioning command: it writes the `rsp:` config block and points rsp at the shared repo-local RedDB store `.red/state/red-skills.rdb` (per ADR 0098). Elision records use the `rsp_elisions_v1` KV collection with storage-class accounting and a physical byte cap; legacy JSON files are only a fallback/migration path, not the normal setup target. `rsp setup` performs no memory-graph migration and does not create, move, or repoint `.red/memory/graph.rdb` or `plugins.memory.storePath`; memory and brain keep using RedDB through their own provisioning path.
4. **Self-ignore `.red/`'s local state.** Whenever `.red/` exists (fresh scaffold or pre-existing), make the directory protect itself so `.red/tmp`, `.red/state`, and `.red/researches` never get committed regardless of the repo-root `.gitignore`. Write `.red/.gitignore` if it is **missing** with exactly:

   ```gitignore
   # Generated by /red-setup — local AFK/runtime state, never committed.
   tmp/
   state/
   researches/
   ```

   If `.red/.gitignore` already **exists**, apply the **gitignore-append exception**: append whichever of `tmp/`, `state/`, or `researches/` is missing, and never rewrite or reorder existing lines. Keep tracked `.red` content (`config.yaml`, `contexts/`, `adr/`, `agents/`, `contracts/`, `hooks/`) committable — only local state and generated research reports are ignored. Do **not** `git add` `.red/.gitignore` (step 5 — the user controls when `.red/` lands in git).
5. **Task-class route proposal (fresh or existing `.red/config.yaml`).** Show the four runner/model/effort results from Section G and the complete `plugins.dev.afk.routes` YAML. On explicit approval, replace the fresh template's commented route example or surgically merge only the confirmed classes into an existing config. Preserve unmapped classes and unrelated config. Without approval, make no route edit; `afk.default_runner` remains the fallback.
6. **Validation moments proposal (fresh or existing `.red/config.yaml`).** Use the Section G package-manifest inventory and CI/merge-queue evidence to present the exact proposed `plugins.dev.afk.validation` YAML. Name every discovered script and package before proposing the package-manager invocation, explain each moment and every omitted moment, and ask for edits or approval. Never write discovered commands without confirmation. On explicit approval, replace the fresh template's commented example or surgically merge the confirmed `iteration`, `post_done`, and `landing` lists into an existing config; preserve unrelated config and remove no legacy alias unless the operator explicitly approved that migration. Without approval, make no Validation moments edit.
7. **Release standard proposal (fresh or existing `.red/config.yaml`).** Use the Section G release choices and workspace inspection to show the exact top-level `release.*` YAML: `scheme`, `trigger`, `prerelease`, `execution`, non-empty `version_surfaces`, and optional `sync_command`. Keep every detected npm/Cargo manifest, preserve existing declared exotic surfaces on rerun, and ask the operator to add or edit carriers before approval. Never write detected Version surfaces without confirmation. On explicit approval, replace the fresh template's commented example or surgically merge the exact confirmed block into an existing config while preserving unrelated keys and comments. Without approval, make no Release standard edit. This confirmation gate is identical for a fresh or existing `.red/config.yaml`. Print the prerequisite that every generated job that pushes a ref — the tag-cutting job, and the version-branch job under the Version-PR trigger — needs a repository secret named `RELEASE_PAT`, holding a contents-write credential whose pushes can start workflows; the operator provisions the secret before the first release, and setup never asks for or stores its value.
8. **Command guard write (only when Section G1 was explicitly accepted).** Update `.red/config.yaml` with the confirmed `command_guard` policy. If the file is fresh, replace the commented placeholder with the confirmed block. If the file already existed, merge only the accepted `command_guard.global`, `command_guard.main`, and/or `command_guard.worktree` entries, appending without duplicates and preserving unrelated content. If a legacy `command_guard.deny` block exists, leave it intact unless the user explicitly approved migrating it to `global`.
9. **Mandatory post-write config check.** Load the just-written `.red/config.yaml` through the real dev config loader before setup can finish. From a source checkout, run `pnpm --filter @reddb-io/dev dev red-doctor` from the target repo root; from an installed plugin, call the rs_dev `red_doctor` read tool. If the loader prints an off-contract-spelling warning such as root-level `dev.*` or bare `afk.*`, treat the check as red: fix `.red/config.yaml` back to the template spelling, re-run the same check, and only continue when the warning is gone.
10. Do **not** `git add` or commit `.red/config.yaml` or `.red/.gitignore` — the user controls when they land in git.

Install and record required host binaries (Section E2):

1. Install the pinned official crate exactly as documented:

   ```bash
   cargo install reddb-io-tq --version 0.26.2 --locked --force
   ```

2. Verify `tq --version` reports `0.26.2` or newer. If it is older, stop and report the mismatch; do not offer a jq fallback.
3. Ensure `.red/config.yaml` records the pin:

   ```yaml
   host_binaries:
     tq:
       version: 0.26.2
   ```

   If `.red/config.yaml` already exists, merge only that `host_binaries.tq.version` entry and preserve unrelated content.

For Section E3, provision the execution daemon:

1. Run `npx -y -p @reddb-io/red-skills@<version> red-skills-redskilled provision` — the canonical npm direct-run form (ADR 0091), which works on a host that has never seen this daemon. It creates the host-scoped home, starts the daemon, and prints the audit. **Never `mkdir ~/.red/redskilled/` here** — the home belongs to `redskilled` (ADR 0130 Amendment 1) and this skill's `.red/` authority is repository-scoped. Re-running is a no-op, so run it on every pass.
2. If the verdict is not `ok`, print the per-check fix the command already named and stop rather than improvising one. A `daemon-entry` finding is a missing published bundle, cured by warming the bundle for this host and re-running — never by pointing the daemon at a caller's own entry.
3. Provisioning installs the always-on user service by default (ADR 0150 §4); tell the user the `systemctl --user` commands that activate it across logins. The installer writes the unit only when absent; per the no-clobber rule, an existing `redskilled.service` is left exactly as the operator has it. Pass `--no-unit` only when the user asked to keep their own arrangement.
4. Do not write anything about the daemon into `.red/config.yaml` — the daemon reads no repository config (ADR 0130 rule 3).

If the user accepted Section H, activate the development workflow:

1. Write the canonical block from this skill rather than hand-editing prose into the rules file. `/red-setup` owns every write into a repository's agent rules (ADR 0147 rule 1 left it no shipped injector to shell out to): upsert the `## Development workflow` section — including the four-Working-mode table — into both `AGENTS.md` and `CLAUDE.md`, create `.red/config.yaml` if still missing, and set `plugins.dev.lock.primary-branch: true`. From a source checkout the same writer is reachable as `pnpm --filter @reddb-io/dev dev inject-development-workflow --root <repo-root>`.
2. Making the same changes by hand: add or update the canonical `plugins:` → `dev:` → `lock:` block in `.red/config.yaml` so `primary-branch` is `true`, then upsert the canonical `## Development workflow` block in both `AGENTS.md` and `CLAUDE.md`. Never append a duplicate block; update the existing section in place. Leave any legacy top-level `dev.lock.*` keys untouched; `/red-doctor --fix` owns that migration.
3. In the recap, explicitly point the user at `/go` for one-off concrete work, and at a normal PR for a hand-worked worktree branch that is already committed and pushed.

If the user accepted Section F, wire the statusline:

1. Check the opt-out: if `.red/config.yaml` exists and contains an `afk:` block with `statusline: false`, log `afk.statusline: false in .red/config.yaml — skipping statusline wiring` and skip the rest of this step.
2. Check for an existing `statusLine` key in `.claude/settings.json`. If one is present, log `statusLine already configured in .claude/settings.json — leaving as-is` and skip the rest of this step.
3. Otherwise, ensure `.claude/` exists and merge `{"statusLine":{"type":"command","command":"red-skills-claude-statusline"}}` into `.claude/settings.json`. Use the legacy fleet command from Section F only when the operator explicitly requested the fleet panel. Use `jq` for the merge when the file already has unrelated keys; create a fresh file containing only `statusLine` when missing.
4. **Report `written, restart needed` — writing the key is not loading it.** Claude Code reads `.claude/settings.json` at **session start**, so the entry this run just wrote is on disk and absent from the running process: the line stays blank until the user starts a new session, and no host surface says why (#3075). Say the verdict here and carry it into the recap, naming the cure as **start a new session**. `/reload-plugins` is not the cure — it reloads plugins, not project settings. State it **only on this path**: a run that took step 1's opt-out or step 2's existing-key skip changed no setting, so it has **no restart to ask for** and must stay silent about one.

If the user confirmed any hook scripts from Section I:

1. For each confirmed suggestion, ensure `.red/hooks/<point>/` exists (create the directory; `.red/` is already authorized by Section A0 — subdirectories under it are permitted).
2. Write `.red/hooks/<point>/<name>` with the script content. Per the no-clobber rule, if the file already exists, skip it silently — log `.red/hooks/<point>/<name> already exists — not overwriting` and move on.
3. Update `.red/config.yaml`: add the script path under the `afk.hooks.<point>:` list. Use the relative-to-root form `bash .red/hooks/<point>/<name>` as the command string. If the key already has entries, append without duplicating; if missing, add it. The `afk:` → `hooks:` → `<point>:` nesting matches the config-template structure.
4. Do **not** `git add` any of the written files or the updated config.

Script content for each signal type (all open with `#!/usr/bin/env bash` + `set -euo pipefail`):

- `red-run-tests.sh` (`pre_merge`): `<pm> run test`
- `red-typecheck.sh` (`pre_merge`): `<pm> run typecheck` (or `type-check` per the detected key)
- `red-lint.sh` (`pre_merge`): `<pm> run lint`
- `red-build.sh` (`pre_merge`): `<pm> run build`
- `red-e2e.sh` (`post_merge`): `<pm> run e2e` (or `test:e2e` per the detected key)
- `red-make-<target>.sh` (`pre_merge`): `make <target>`
- `red-cargo-test.sh` (`pre_merge`): `cargo test`
- `red-gradle-check.sh` (`pre_merge`): `./gradlew check`
- `red-lint-staged.sh` (`pre_merge`): `npx lint-staged`
- `red-pre-commit.sh` (`pre_merge`): `pre-commit run --all-files`
- `red-slack-notify.sh` (`post_merge`):

  ```bash
  #!/usr/bin/env bash
  set -euo pipefail
  # Post-merge Slack notification. Set SLACK_WEBHOOK_URL before running /afk.
  [ -z "${SLACK_WEBHOOK_URL:-}" ] && exit 0
  curl -sf -X POST "$SLACK_WEBHOOK_URL" \
    -H "Content-Type: application/json" \
    -d "{\"text\":\"AFK merged issue #${RED_AFK_ISSUE:-?} on ${RED_AFK_REPO:-repo}\"}"
  ```

## Verify the session sees the plugin

**Run this before the recap, every pass: enabling a plugin is not loading it.** A host CLI registers MCP servers **at plugin load**, so a plugin installed or updated in THIS session has its `.mcp.json` written and its server processes never started — every file valid on disk, zero tools in the session (#3062).

1. **Ask the session, not the disk.** For each plugin just enabled, look for the MCP tools it declares in `plugins/<name>/.mcp.json` (`dev` declares `rs_dev`). Hosts prefix them, so the identifiers to look for are `mcp__<slug>__<tool>` (for example `mcp__plugin_dev_rs_dev__project_status`). Resolve them with a tool search; do not infer presence from the manifest you just read.
2. **Report one of two verdicts, never a bare success.**
    - **`installed and loaded`** — the session sees at least one tool from every enabled plugin's declared servers. Say so and continue to the recap.
    - **`installed, reload needed`** — the session sees none of a plugin's declared MCP tools. Say that verbatim and name the cure: **run `/reload-plugins`, or start a new session**. Name which plugin, and which servers are missing.
3. **Never perform the reload yourself, and never "fix" it on disk.** The declaration is already correct; only the load is missing. Do not edit `.mcp.json`, re-register the marketplace, or start a server process by hand — those change a file that is not broken and leave the real gap in place.
4. **Corroborate with the doctor when asked.** `/red-doctor --session-mcp "<what this session sees, or none>"` runs the same audit as check 27 and prints the same cure. It is a read-only second opinion, not a substitute for saying the verdict here.

## Report the files this run wrote and never committed

**Run this immediately before the recap: this skill leaves the tree dirty on purpose, so it must say so.** Setup writes `.red/config.yaml`, `.red/.gitignore` and any accepted `.red/hooks/**` scripts and is forbidden to `git add` them — that is the operator's decision, not this skill's. Nothing else closes the loop, so before #3106 a fresh repository looked set up, reported success, and then died at first `/afk` boot with a message about git ancestry that never mentioned setup.

1. **Name every file, exactly as written.** List each path this run created or merged and mark it `uncommitted`. Do not print a count; a count sends the reader to `git status` for something this run already knows.
2. **Say what stays open until they decide.** The trunk-freshness guard does not special-case these paths: it preserves any dirty path disjoint from the incoming commits and refuses a tracked edit that collides, naming the paths either way. The files still stay outside git, so a teammate cloning the repo gets no RedSkills activation, and `/red-doctor` check 28 keeps reporting them.
3. **Offer the commit; never run it.** Give the exact command and stop there:

    ```bash
    git add .red/config.yaml .red/.gitignore .red/hooks && git commit -m "chore: enable RedSkills in this repo"
    ```

    Offering it is better than naming the files; deciding for them is worse than either. If they say yes, run that command and nothing wider — never `git add -A`, and never a path this run did not write.
4. **Accept "no" as a complete answer.** A repo that deliberately keeps `.red/` out of git is a supported choice; say that adding `.red/` to the root `.gitignore` silences the doctor row for good, and move on.

## Done

Tell the user the setup is complete, the uncommitted-files report from *Report the files this run wrote and never committed*, the session verdict from *Verify the session sees the plugin* (`installed and loaded`, or `installed, reload needed` plus `/reload-plugins`), the statusline verdict from *wire the statusline* (`written, restart needed` plus **start a new session** — and nothing at all when this run skipped the write), which plugins are now enabled here (and that all other directories stay inert until they run this skill there too), and which engineering skills will now read from these files. If they enabled **memory** or **brain**, point them at the next step — `/memory:init` to pick a storage mode, or the brain setup — since enabling only authorizes the plugin to run; its own init configures it. Mention they can edit `.red/agents/*.md` directly later, and that one-off concrete work should be dispatched with `/go` (backlog via `/afk`, parked issues via `/retake`). Re-run this skill to enable or disable a plugin, switch issue trackers, or restart from scratch.
