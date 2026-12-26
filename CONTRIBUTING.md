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

## Package Dev for a release

From the verified release commit, run `node scripts/package-dev.mjs`. It packages the committed Dev plugin and writes a ZIP and a matching Antigravity `marketplace.json` to `dist/`. The catalog points to the ZIP on the release tag for the plugin version. Upload the pair together. The repository's local marketplace paths are for source checkouts.

Run `agy plugin validate plugins/dev --strict` and validate the ZIP with the same flag before publication. After publication, run `agy plugin validate dist/marketplace.json --strict` to check the hosted archive and its checksum.

## Continuous integration

`quick-checks.yml` is the only workflow that runs automatically. Keep it under three minutes. Give anything heavier a `workflow_dispatch` trigger.

## Credit

When a skill adapts someone's work, link the exact version at the end of the file and add the license to `NOTICE` when text was reused.
