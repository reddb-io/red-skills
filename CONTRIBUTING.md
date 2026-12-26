# Contributing

## Change a skill

1. Edit or add `plugins/<plugin>/skills/core/<name>/SKILL.md`. The frontmatter needs a `name` that matches the directory and a `description` with phrases people would say. Keep the body short and move detail into `references/`.
2. For a new skill, add its path to `plugins/<plugin>/.claude-plugin/plugin.json`. For Dev, also add a row to `README.md` and `skills/README.md`.
3. Regenerate the files for the other hosts, then check everything:

```sh
node scripts/manifests.mjs
node scripts/check.mjs
```

The Claude manifests and the skill frontmatter are the source. `scripts/manifests.mjs` writes the Codex, Gemini and Pi files from them, so edit those only through their source.

`scripts/check.mjs` confirms that generated files are current, every skill is declared, names match directories, local links work, the text has no obvious Portuguese and only one workflow runs automatically.

Before proposing a new or changed description, try the request it should catch and the nearest request it should leave alone, each in a fresh session.

## Continuous integration

`quick-checks.yml` is the only workflow that runs automatically. Keep it under three minutes. Give anything heavier a `workflow_dispatch` trigger.

## Credit

When a skill adapts someone's work, link the exact version at the end of the file and add the license to `NOTICE` when text was reused.
