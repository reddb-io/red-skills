# Choosing the Dev skills

The [daily catalog](../skills/README.md) lists the skills installed by the [Dev manifest](../plugins/dev/.claude-plugin/plugin.json). [Council](../plugins/dev/skills/core/council/SKILL.md) is installed with Dev and takes explicit requests for independent opinions. The [Redskilled compatibility catalog](../plugins/dev/redskilled-skills.json) supplies the released 50 to Workers and the explicit operator profile.

## What we adapted

Take “pega a #42 e resolve esse crash”. Read the issue for the agreed behavior, exercise the interface where it fails, and carry the evidence to the endpoint the user asked for. The same three influences apply when planning or reviewing a change.

| Source | Choice in Red Skills |
| --- | --- |
| [Matt Pocock’s engineering skills](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering) | Use the team’s domain language to make decisions and slice GitHub issues into independently demonstrable changes. |
| [Lauren Tan (@poteto), pstack](https://github.com/cursor/plugins/tree/main/pstack) | Settle technical questions with a prototype, preserve rules in code and executable checks, and substantiate review findings. Red Dev adopts these practices in its existing skills and requires removal of added explanatory source comments. |
| [Theo Browne, tstack](https://github.com/t3dotgg/tstack/tree/b4260d887cf22bd26617cdf86847138577d46414/skills) | Put phrases people say into descriptions. Preserve the distinction between asking for findings, publishing a PR and following it to readiness. Convene a council when requested and identify its actual participants. Adapt full stop and full send as two endpoints of the existing build and PR workflow. |

The Pstack guide allows written plans on request and includes specific comment exceptions. Red Dev keeps planning in chat or the requested issue and preserves required legal notices and tool directives in source. [Pstack design guide](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md) · [No comments](https://github.com/cursor/plugins/blob/main/pstack/skills/no-comments/SKILL.md) · [Comment Sicko](https://github.com/cursor/plugins/blob/main/pstack/agents/comment-sicko.md) · [Interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md)

## What happens to the old Dev catalog

This inventory covers the 50 entries in the preceding Dev manifest and the four drafts that lived under its skills tree. The rows distinguish practices worth keeping from commands that still have operational consumers. “Park” means keep the material available for investigation, outside the daily install.

| Previous entries | Destination and reason |
| --- | --- |
| `start`, `reflect` | Use `decide` to research the facts, then bring the choices that change the plan to the maintainer in rounds with a recommendation. Keep dependent choices for a later round and use existing ADRs as history. |
| `to-spec`, `to-tickets`, `report-bug` | Use `issue` for a GitHub deliverable. Keep the observable symptom, acceptance criteria, independent slices and real blockers. A formal spec remains available to queue operators. |
| `implement`, `tdd` | Use `build` for the agreed slice. Preserve the regression or test-first loop where it helps. Adopting a branch into the queue remains a separate operation. |
| `diagnose` | Keep the name for unexplained failures. The daily skill stops investigating once the evidence supports a cause and fulfills the fix if requested. |
| `ground-truth`, `verify` | Use `prove` when evidence is the requested deliverable. Recheck the affected interface and keep browser-specific instructions available for browser cases. |
| `code-review` | Use `review-pr` for findings against intent and conventions. Publishing or following a PR has its own explicit endpoint. |
| `prototype`, `improve-codebase-architecture`, `how`, `zoom-out` | Park as optional design and orientation material. A throwaway prototype can already serve `decide`. A recurring request for a walkthrough or an architectural assessment could justify a separate entry. |
| `research`, `handoff`, `browser-review` | Park the longer research report, the cross-session handoff and the annotated artifact review. Each has a specific deliverable to test. Browser review is still a draft. |
| `adr-editor` | Legacy ADR collection maintenance by explicit request. Revisit a choice through `decide` and update task-specific agreements through `issue`. |
| `afk`, `go`, `manager`, `retake`, `triage`, `hitl`, `wayfinder` | Retain in the operator profile. Queue dispatch, branch adoption, triage, human decisions and multi-session coordination have effects beyond a local edit. |
| `branch-lock`, `guard-process-birth`, `guard-serialization`, `model-tier-policy` | Retain the branch guard, scoped development rules and runner policy with their host integrations. They serve an operator or an applicable repository path. |
| `context`, `curate`, `ask-red` | Retain legacy context preparation, catalog curation and routing for the full marketplace. Daily requests already have a direct entry. |
| `redskilled`, `red-setup`, `red-doctor`, `red-statusline`, `red-gains`, `dashboard` | Retain for provisioning, debugging and operating Redskilled. Software and publishing belong to its sibling repository. |
| `audit-skills`, `daily-review` | Leave legacy notices in place. The runtime currently lacks the report endpoints these commands need. Reconsider when a report can be served. |
| `resolving-merge-conflicts`, `setup-pre-commit`, `migrate-to-shoehorn`, `git-guardrails-claude-code` | Keep as targeted legacy procedures. The first three are included in Redskilled’s default implementer selection. Check that consumer before retiring their paths. |
| `what`, `to-questionnaire`, `wizard`, `unslop`, `writing-for-agents` | Exclude from daily Dev. These produce a restatement, questionnaire, guided setup, prose edit or contributor guidance. The runtime currently tests public registration of the first three. |
| `ff` | Retain the original path for released Worker allowlists. The daily profile omits prompt reframing. |
| `writing-beats`, `writing-fragments`, `writing-shape` | Moved to [quarantine](../quarantine/). Assembling an article falls outside the coding workflow. These were unpublished drafts. |

### What can be retired now

All 50 previous entries are outside the daily descriptions. The daily and Worker versions of `diagnose` share an ID, so each profile selects its own source directory. A Worker still resolves all 50 released IDs, including in the operator’s `plugins.dev.afk.implementer.skills` allowlist.

`unslop` and `reflect` are the first candidates to retire from the compatibility profile. A search for their commands and skill paths in the Redskilled runtime, workers and install scripts found no direct consumer. The legacy router still offers both. Before removing either ID from a supported release, retire the router entry and account for custom allowlists and explicit operator calls. A repository search cannot measure those.

Keep `audit-skills` and `daily-review` as availability notices while the runtime checks their documented behavior. Keep `what`, `wizard` and `to-questionnaire` while registration is tested. References to `research` from `how` and `wayfinder` still guide operators. The default worker selection, per-skill helpers and cross-skill instructions are separate consumers from the human menu. See the [operator catalog](../plugins/dev/redskilled-skills.json) and the [install and migration instructions](../README.md#install-the-marketplace).

The [single-entry Work experiment](../quarantine/work/SKILL.md) is also in quarantine. It can still be installed on its own to compare with the eight focused descriptions. Matt’s tutor workflow is outside Dev’s purpose and has no entry here.

Bring a parked idea back when a real request repeatedly needs its distinct result. Try the natural request and the nearest competing request in a fresh session. If the existing skill already delivers both correctly, keep the technique as a reference. For legacy entries used by a worker, hook or another plugin, migrate those consumers before retiring the path.

Daily Claude Code and Codex sessions register no Dev hooks. The operator projection carries the two pre-tool guards for runners that enable them. Claude users can explicitly enable the compact runtime status bar.
