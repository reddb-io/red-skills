---
name: redskilled
working-mode: interactive
description: Operates the per-machine redskilled daemon through its published status, provisioning, policy, and lifecycle surfaces, and writes a self-serve debug dossier for the Worker(s) that touched one issue. Use when the operator needs to inspect, provision, configure, restart, or confirm the host-scoped execution daemon, or needs to know what the Worker on issue N is doing, where it stalled, or why it never started.
argument-hint: "nothing to operate the daemon, or an issue number (3351 / #3351) to debug its Worker"
disable-model-invocation: true
---

# Operate redskilled

- For daemon status, provisioning, policy or lifecycle, use the [host procedure](host.md). Project setup belongs to `/red-setup`.
- For an issue number such as `3351` or `#3351`, use the [Worker investigation](worker.md). Read the Worker and daemon evidence and return the dossier path, including when the daemon refused the Worker at birth. This mode leaves the host and queue untouched.

Use `/retake` when the operator wants to recover a ticket’s work across branches, worktrees and PRs.
