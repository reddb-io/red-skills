---
name: design-system
description: "Choose and compose UI components, density and motion for desktop and web. Use for design system lookups, screen blueprints or UI reviews, e.g. “build a desktop dashboard” or “which component should I use here?”"
---

# Use the project's design system

Identify the task, the surface (desktop app, web app or public page) and the renderer. A wide browser window is still a browser. A desktop app can use a web renderer. For a question, explain the choice and show the smallest example supported by local evidence without editing files. For implementation or review, apply that choice to the requested change.

## Start with the screen

If the design calls for creating or changing a 3D asset, use `model-3d` when installed for that part. Keep layout, controls and accessible alternatives here. Styling a viewer around an existing asset needs no modeling.

Read only the relevant blueprint. For a single control, skip the screen guides and check the local value, event, focus and error behavior. Each example uses synthetic data and works as guidance without a service or account.

| User goal | Blueprint |
| --- | --- |
| Arrange navigation, tools and a resizable workspace | [Application shell](blueprints/application-shell.md) |
| Filter a table, chart and KPIs together on desktop or web | [Dashboard](blueprints/dashboard.md) |
| Search, select and inspect records | [Data explorer](blueprints/data-explorer.md) |
| Save preferences and preview changes | [Settings](blueprints/settings.md) |
| Edit a field inline or validate a group of fields | [Forms](blueprints/forms.md) |
| Publish a discoverable page with an interactive demo | [Marketing](blueprints/marketing.md) |

Preserve explicit user preferences. Desktop apps and dashboards on either platform start at `tiny` or `compact`. With no preference or established dense default, use `compact`. Allow `tiny` for maximum visible rows. Keep touch targets usable, support keyboard focus and honor reduced motion. Never infer density from window width.

Resolve links relative to this skill. If a host exposes only `SKILL.md`, follow its symlink or look in `plugins/dev/skills/core/design-system/` in a matching local RedSkills checkout. If neither is available, use the rules here with the project's own examples and disclose the missing reference.

## Find what this app can use

1. Read the app's instructions and trace a nearby screen to its imports, shared wrappers and initialization. In a monorepo, stay with that app's renderer and dependencies.
2. Find the local guide, component explorer or installation record. If the names are unfamiliar, try these searches from the app directory. Check imported paths directly for ignored vendor files.

   ```sh
   rg --files -g '*receipt*.json' -g '*design*system*' -g '*.stories.*' -g '*tokens*'
   rg -il 'design[ _-]?system|component library|storybook|themeprovider' -g '*.md' -g 'package.json' -g 'Cargo.toml' -g '*.{js,jsx,ts,tsx,svelte,rs}'
   ```

3. Check the manifest, lockfile or vendored receipt for the installed version, renderer and selected modules. Check the actual exports and types, including any local wrapper. A catalog entry alone cannot prove availability.
4. Search by task before guessing a component name. Try both “date range filter” and “start and end dates”. Compare candidates, then read the chosen API and one example for the target renderer. Use the project's documented CLI or local docs.

If an authorized design system MCP is already configured, inspect its read-only tools and resources. Confirm which app and version it covers. Search installed components by intent, compare alternatives, look up only the relevant properties and request the matching example for the same task and renderer. Treat a catalog-only connection as reference material.

When sources disagree, follow the installed API and flag the mismatch. If a component is missing, check for an existing composition before proposing a new dependency. If the guide is missing, use nearby calls, types and tests. If no system is evident, name what is missing and ask for the local entry point only if needed. Never invent an import, install a server or upgrade dependencies during lookup.

## Choose the guidance you need

- For visual decisions, read [foundations](references/foundations.md), [density](references/density.md) or [motion](references/motion.md). Match these concepts to values the installed system supports.
- For component tradeoffs, state ownership and review, consult [control selection](references/component-selection.md), [composition](references/composition.md), [accessibility](references/accessibility.md) or [common mistakes](references/anti-patterns.md) as needed.
- For an implementation, select the actual target. [JavaScript](implementations/javascript.md) covers shared logic, [CSS](implementations/css.md) covers visual setup, [React](implementations/react.md) and [Svelte](implementations/svelte.md) cover web bindings, and [Rust / GPUI](implementations/gpui.md) covers native views and web previews. Verify support per target.

## Verify and share

When implementing a change, exercise the requested path and one failure or recovery path. Identify who owns the state, what the user observes and what you could actually verify. Report gaps per target.

For open source work, make the example reproducible from the public checkout. Include the public setup or test command when verified, synthetic input, expected result and a way to reset. Keep private repository and package names, paths, code, credentials and internal links out of public output, commits and pull requests. Use only generic terms in external searches. Never require a private guide, MCP server or account to follow a public example.
