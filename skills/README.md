# Skills

The revamp has two candidates. A is [work](work/SKILL.md), the single entry point. B exposes the eight sibling directories below. Each skill installs independently and receives the user's task in the active session.

| Request | Skill | Result and possible handoff | Related marketplace guidance |
| --- | --- | --- | --- |
| “Vamos decidir como fazer isso” | [decide](decide/SKILL.md) | A decision or the remaining product question. If tracking is requested, pass the decision to `issue`. | [start](../plugins/dev/skills/engineering/start/SKILL.md) for a domain interview, [prototype](../plugins/dev/skills/engineering/prototype/SKILL.md) for a technical unknown. |
| “Abre uma issue pra esse crash” | [issue](issue/SKILL.md) | A draft or issue URL with acceptance criteria. `build` can pick up a filed issue when implementation is requested. | [report-bug](../plugins/dev/skills/engineering/report-bug/SKILL.md) for structured bug intake, [to-tickets](../plugins/dev/skills/engineering/to-tickets/SKILL.md) for splitting a spec. |
| “Pega a #42 e implementa” | [build](build/SKILL.md) | A change and evidence against its criteria. For a requested PR, pass the branch, evidence and issue to `open-pr`. | [implement](../plugins/dev/skills/engineering/implement/SKILL.md) for interactive spec execution, [tdd](../plugins/dev/skills/engineering/tdd/SKILL.md) for its test-first loop. |
| “Descobre por que trava” | [diagnose](diagnose/SKILL.md) | A cause and a reproducible scenario. If a fix was requested, rerun that scenario after the change. | The [marketplace diagnose](../plugins/dev/skills/engineering/diagnose/SKILL.md) also covers instrumentation and difficult regressions. |
| “Só confirma se resolveu” | [prove](prove/SKILL.md) | An observed result for the candidate. A failed check can seed `diagnose` if investigation is requested. | [ground-truth](../plugins/dev/skills/engineering/ground-truth/SKILL.md) defines evidence freshness, [verify](../plugins/dev/skills/engineering/verify/SKILL.md) drives the browser. |
| “Revisa esse diff” | [review-pr](review-pr/SKILL.md) | Findings tied to a candidate. A behavioral finding can reuse evidence from `prove`. A review-only request ends with the findings. | [code-review](../plugins/dev/skills/engineering/code-review/SKILL.md) checks the diff against intent and repository standards. |
| “Abre o PR” | [open-pr](open-pr/SKILL.md) | A new or existing PR URL and current status. `ready-pr` follows it if the user requested readiness. | [retake](../plugins/dev/skills/engineering/retake/SKILL.md) recovers tracked work and can adopt a branch through the runtime. |
| “Acompanha esse PR até ficar pronto” | [ready-pr](ready-pr/SKILL.md) | The agreed endpoint for an existing PR. A new head can require fresh proof and review. Merge only when the user asks. | [retake](../plugins/dev/skills/engineering/retake/SKILL.md) resumes a ticket, [hitl](../plugins/dev/skills/engineering/hitl/SKILL.md) records a human decision in the queue. |

Each pilot entry works independently. “Implement #42 and open a PR” uses `build` then `open-pr`, passing the evidence once. “Só rascunha a issue” ends with the draft. The links in the last column locate specialized instructions for maintainers comparing the two catalogs.

For “pega a #42 e resolve esse crash”, read the issue and latest comments. A symptom, reproduction steps or a hypothesis points to `diagnose`. A correction already chosen in the issue points to `build`. Either route can deliver the requested fix.

The pilot project's `AGENTS.md` uses this instruction for issue-based work.

> Em tarefas de uma issue, leia o texto e os comentários antes de explorar o código. Carregue a skill da etapa atual. Para um crash com correção já escolhida na issue, use `build` até verificar o resultado. Se a issue traz apenas o sintoma, passos para reproduzir ou uma hipótese, use `diagnose` até resolver o pedido. Só reabra a investigação se a reprodução contrariar a explicação aceita ou se a correção falhar.

Either pilot can also install [council](council/SKILL.md). “Chama o council para avaliar esse PR” requests independent assessments from three providers. The same request can concern a design decision before a diff exists.

## Existing marketplace skills, A–Z

- [adr-editor](../plugins/dev/skills/engineering/adr-editor/SKILL.md) · dev, legacy ADR collection maintenance. In the pilot, `decide` revisits the choice and `issue` records task-specific agreements.
- [afk](../plugins/dev/skills/engineering/afk/SKILL.md) · dev
- [ask-red](../plugins/dev/skills/engineering/ask-red/SKILL.md) · dev
- [audit-skills](../plugins/dev/skills/engineering/audit-skills/SKILL.md) · dev
- [bootstrap](../plugins/internal/skills/maintainer/bootstrap/SKILL.md) · internal
- [branch-lock](../plugins/dev/skills/misc/branch-lock/SKILL.md) · dev
- [browser-review](../plugins/dev/skills/in-progress/browser-review/SKILL.md) · dev (draft)
- [capture](../plugins/brain/skills/core/capture/SKILL.md) · brain
- [code-review](../plugins/dev/skills/engineering/code-review/SKILL.md) · dev
- [context](../plugins/dev/skills/engineering/context/SKILL.md) · dev
- [context-status](../plugins/memory/skills/core/context-status/SKILL.md) · memory
- [create-plugin](../plugins/internal/skills/maintainer/create-plugin/SKILL.md) · internal
- [curate](../plugins/dev/skills/engineering/curate/SKILL.md) · dev
- [daily-review](../plugins/dev/skills/engineering/daily-review/SKILL.md) · dev
- [dashboard](../plugins/dev/skills/engineering/dashboard/SKILL.md) · dev
- [diagnose](../plugins/dev/skills/engineering/diagnose/SKILL.md) · dev
- [doctor](../plugins/memory/skills/core/doctor/SKILL.md) · memory
- [export](../plugins/memory/skills/core/export/SKILL.md) · memory
- [extract](../plugins/memory/skills/core/extract/SKILL.md) · memory
- [ff](../plugins/dev/skills/productivity/ff/SKILL.md) · dev
- [git-guardrails-claude-code](../plugins/dev/skills/misc/git-guardrails-claude-code/SKILL.md) · dev
- [go](../plugins/dev/skills/engineering/go/SKILL.md) · dev
- [ground-truth](../plugins/dev/skills/engineering/ground-truth/SKILL.md) · dev
- [guard-process-birth](../plugins/dev/skills/engineering/guard-process-birth/SKILL.md) · dev
- [guard-serialization](../plugins/dev/skills/engineering/guard-serialization/SKILL.md) · dev
- [handoff](../plugins/dev/skills/productivity/handoff/SKILL.md) · dev
- [health](../plugins/memory/skills/core/health/SKILL.md) · memory
- [hitl](../plugins/dev/skills/engineering/hitl/SKILL.md) · dev
- [how](../plugins/dev/skills/engineering/how/SKILL.md) · dev
- [implement](../plugins/dev/skills/engineering/implement/SKILL.md) · dev
- [improve-codebase-architecture](../plugins/dev/skills/engineering/improve-codebase-architecture/SKILL.md) · dev
- [improve-skills](../plugins/memory/skills/core/improve-skills/SKILL.md) · memory
- [ingest](../plugins/memory/skills/core/ingest/SKILL.md) · memory
- [init](../plugins/memory/skills/core/init/SKILL.md) · memory
- [manager](../plugins/dev/skills/engineering/manager/SKILL.md) · dev
- [migrate-to-shoehorn](../plugins/dev/skills/misc/migrate-to-shoehorn/SKILL.md) · dev
- [model-tier-policy](../plugins/dev/skills/engineering/model-tier-policy/SKILL.md) · dev
- [prototype](../plugins/dev/skills/engineering/prototype/SKILL.md) · dev
- [recall](../plugins/memory/skills/core/recall/SKILL.md) · memory
- [red-doctor](../plugins/dev/skills/engineering/red-doctor/SKILL.md) · dev
- [red-gains](../plugins/dev/skills/engineering/red-gains/SKILL.md) · dev
- [red-setup](../plugins/dev/skills/engineering/red-setup/SKILL.md) · dev
- [red-statusline](../plugins/dev/skills/engineering/red-statusline/SKILL.md) · dev
- [redskilled](../plugins/dev/skills/engineering/redskilled/SKILL.md) · dev
- [reflect](../plugins/dev/skills/productivity/reflect/SKILL.md) · dev
- [report-bug](../plugins/dev/skills/engineering/report-bug/SKILL.md) · dev
- [research](../plugins/dev/skills/knowledge/research/SKILL.md) · dev
- [resolving-merge-conflicts](../plugins/dev/skills/engineering/resolving-merge-conflicts/SKILL.md) · dev
- [retake](../plugins/dev/skills/engineering/retake/SKILL.md) · dev
- [search](../plugins/brain/skills/core/search/SKILL.md) · brain
- [setup-pre-commit](../plugins/dev/skills/misc/setup-pre-commit/SKILL.md) · dev
- [skills-status](../plugins/memory/skills/core/skills-status/SKILL.md) · memory
- [start](../plugins/dev/skills/engineering/start/SKILL.md) · dev
- [status](../plugins/brain/skills/core/status/SKILL.md) · brain
- [store](../plugins/memory/skills/core/store/SKILL.md) · memory
- [tdd](../plugins/dev/skills/engineering/tdd/SKILL.md) · dev
- [think](../plugins/brain/skills/core/think/SKILL.md) · brain
- [to-questionnaire](../plugins/dev/skills/productivity/to-questionnaire/SKILL.md) · dev
- [to-spec](../plugins/dev/skills/engineering/to-spec/SKILL.md) · dev
- [to-tickets](../plugins/dev/skills/engineering/to-tickets/SKILL.md) · dev
- [triage](../plugins/dev/skills/engineering/triage/SKILL.md) · dev
- [unslop](../plugins/dev/skills/productivity/unslop/SKILL.md) · dev
- [verify](../plugins/dev/skills/engineering/verify/SKILL.md) · dev
- [view](../plugins/brain/skills/core/view/SKILL.md) · brain
- [view](../plugins/memory/skills/core/view/SKILL.md) · memory
- [wayfinder](../plugins/dev/skills/engineering/wayfinder/SKILL.md) · dev
- [what](../plugins/dev/skills/productivity/what/SKILL.md) · dev
- [wiki](../plugins/memory/skills/core/wiki/SKILL.md) · memory
- [wiki-init](../plugins/memory/skills/core/wiki-init/SKILL.md) · memory
- [wizard](../plugins/dev/skills/engineering/wizard/SKILL.md) · dev
- [writing-beats](../plugins/dev/skills/in-progress/writing-beats/SKILL.md) · dev (draft)
- [writing-for-agents](../plugins/dev/skills/productivity/writing-for-agents/SKILL.md) · dev
- [writing-fragments](../plugins/dev/skills/in-progress/writing-fragments/SKILL.md) · dev (draft)
- [writing-shape](../plugins/dev/skills/in-progress/writing-shape/SKILL.md) · dev (draft)
- [zoom-out](../plugins/dev/skills/engineering/zoom-out/SKILL.md) · dev
