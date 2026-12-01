---
name: work
description: Follow the Red Skills workflow when the user explicitly asks for the Work workflow, from a design decision or GitHub issue through implementation, diagnosis, verification, review, or PR delivery in the current coding session.
---

# Work

Pick the route from the outcome the user asks for. A GitHub number identifies an object. The verb determines the work. Carry the user's requested endpoint through the session. For a compound request, finish each applicable route and continue to the agreed endpoint. Use local project commands and the GitHub connector or authenticated `gh` available to this session.

| Request | Route | Result |
| --- | --- | --- |
| Discuss what to build, choose a design | Decide | A decision, tradeoffs, or the remaining product question |
| Create, split or refine issues | Track | A draft when asked to draft, otherwise the requested GitHub issues |
| Implement an agreed behavior or work an issue | Build | Working change with evidence against the acceptance criteria |
| Explain or fix an observed failure | Diagnose | Reproduced cause, or a verified fix when requested |
| Check whether an existing change works | Verify | Observed result on the affected interface |
| Review a diff or PR | Review | Findings tied to a specific candidate |
| Open, resume, prepare or merge a PR | Deliver | The requested GitHub delivery state |

“File an issue for this crash” enters Track. “Find out why #42 crashes” enters Diagnose. “Review PR #42” ends with a review. “Fix #42 and open a PR” carries the issue through implementation and delivery. Ask only when the ambiguity would change the work or its external effects.

## Decide

Read the current implementation and existing decisions first. Identify the choice that changes the user's experience. Where a small, reversible experiment can distinguish alternatives, run it. Record what was decided, why and how someone could demonstrate it. When the user wants discussion, finish at that decision.

## Track and build

For GitHub issue work, use [issues](references/issues.md). For a clear local change, work directly in the active session. On implementation, exercise one end-to-end slice, run the project's relevant checks, and compare the outcome with the acceptance criteria. Keep the issue reference with the change so a later reviewer can recover the intent.

## Diagnose and verify

Reproduce the symptom through the interface where it occurred. Vary one relevant condition to distinguish causes. A diagnosis-only request ends with the evidence, cause or remaining uncertainty. For a fix, make the smallest change supported by that evidence and repeat the original scenario.

For verification, start with the candidate already under review. Drive the actual entry point and inspect the resulting state. For a CLI that writes a file, capture invocation, exit status and file contents. For a desktop change, exercise the control in the app and observe the effect after reopening if persistence matters. Record the candidate, expected result, observed result and anything the environment prevented you from checking.

## Review and deliver

Use [pull requests](references/pull-requests.md) for independent review, taking over an existing PR, preparing one, or following it through checks. A review in chat can end with findings. Publishing, applying fixes and merging follow the endpoint requested by the user.
