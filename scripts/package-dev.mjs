#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(process.argv[2] ?? join(root, "dist"));
const git = (...args) => execFileSync("git", ["-c", "core.autocrlf=false", ...args], { cwd: root });
const head = git("rev-parse", "HEAD").toString().trim();
const { name, version, description, repository } = JSON.parse(git("show", `${head}:plugins/dev/.gemini-plugin/plugin.json`));
const mtime = git("log", "-1", "--format=%cI", head, "--", "plugins/dev", "LICENSE", "NOTICE").toString().trim();
const notices = ["LICENSE", "NOTICE"].map((path) => `--add-virtual-file=${path}:${git("show", `${head}:${path}`)}`);
const archive = git("archive", "--format=zip", `--mtime=${mtime}`, ...notices, `${head}:plugins/dev`);
const filename = `red-skills-${name}-${version}.zip`;
const source = {
  url: `${repository}/releases/download/v${version}/${filename}`,
  sha256: createHash("sha256").update(archive).digest("hex"),
};
const catalog = { name: "red-skills", plugins: [{ name, version, description, source }] };

await mkdir(output, { recursive: true });
await writeFile(join(output, filename), archive);
await writeFile(join(output, "marketplace.json"), `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Packaged ${filename} from ${head} in ${output}`);
