---
name: design-system
working-mode: interactive
description: "Find and compose UI components and tokens from the project's design system. Use for questions like 'qual componente usar aqui?', 'como ligar esses filtros?' or 'check this screen against our design system'."
---

# Use the project's design system

Start with the interaction the user needs and the application that owns it. For a question, explain the choice and show the smallest example supported by local evidence without editing files. For an implementation or review, apply the same lookup to the requested change.

## Find what this app can use

1. Read the app's instructions and trace a nearby screen to its imports, shared wrappers and initialization. In a monorepo, stay with that app's renderer and dependencies.
2. Find the local guide, component explorer or installation record. If the names are unfamiliar, try these searches from the app directory. Check imported paths directly for ignored vendor files.

   ```sh
   rg --files -g '*receipt*.json' -g '*design*system*' -g '*.stories.*' -g '*tokens*'
   rg -il 'design[ _-]?system|component library|storybook|themeprovider' -g '*.md' -g 'package.json' -g 'Cargo.toml' -g '*.{js,jsx,ts,tsx,svelte,rs}'
   ```

3. Check the manifest, lockfile or vendored receipt for the installed version, renderer and selected modules. Check the actual exports and types, including any local wrapper. A catalog entry alone cannot prove availability.
4. Search by task before guessing a component name. Try both “filtro por período” and “date range”. Compare candidates, then read the chosen API and one example for the target renderer. Use the project's documented CLI or local docs.

If an authorized design system MCP is already configured, inspect its read-only tools and resources. Confirm which app and version it covers. Search installed components by intent, compare alternatives, look up only the relevant properties and request the matching example for the same task and renderer. Treat a catalog-only connection as reference material.

When sources disagree, follow the installed API and flag the mismatch. If a component is missing, check for an existing composition before proposing a new dependency. If the guide is missing, use nearby calls, types and tests. If no system is evident, name what is missing and ask for the local entry point only if needed. Never invent an import, install a server or upgrade dependencies during lookup.

## Compose and verify

- **Foundation.** Locate the style entry point or native theme setup. Reuse semantic tokens and inherit the app's theme, color mode, density and motion preferences. Check contrast, hover, visible keyboard focus and reduced motion in the supported modes.
- **Controls.** Confirm value ownership, events, accessible labels, keyboard behavior and disabled or error states. Check React and Svelte bindings separately. For plain JavaScript, distinguish shared logic from rendering. For Rust, test the native implementation separately from a web preview.
- **Inline editing.** Look for an existing editor before combining a label and input. An empty value still needs a discoverable edit action. Test keyboard entry, invalid input, cancel and focus return.
- **Composition.** For a period filter driving a table, chart and KPI, keep one applied range. Derive all three from the same filtered data or query parameters. When the design calls for an Apply button, editing a draft should leave all three unchanged. Exercise Apply, an empty result and Reset. Check that all three agree after each action.

Point to the evidence available to the reader and state what remains unverified. Use only generic terms in external searches. Keep private repository and package names, paths, source, credentials and internal links out of public output, including commits and pull requests. Use synthetic examples for public explanations.
