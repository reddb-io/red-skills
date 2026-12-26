#!/usr/bin/env node
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expectedFiles, findSkills, readFrontmatter } from "./manifests.mjs";

const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
const problems = [];
const ignored = /(^|\/)(\.git|node_modules|\.red\/tmp)(\/|$)/;
const show = (path) => relative(root, path).replaceAll("\\", "/");
const readText = async (path) => (await readFile(path, "utf8")).replaceAll("\r\n", "\n");
const readJson = async (path) => JSON.parse(await readText(path));

async function filesMatching(pattern) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((path) => !ignored.test(show(path)));
}

async function checkGeneratedFiles() {
  for (const [path, content] of await expectedFiles(root)) {
    const file = join(root, path);
    if (!existsSync(file) || (await readText(file)) !== content) {
      problems.push(`${path}: out of date, run node scripts/manifests.mjs`);
    }
    if (path.endsWith("/.gemini-plugin/plugin.json")) {
      const manifest = JSON.parse(content);
      if ("interface" in manifest || !manifest.displayName) {
        problems.push(`${path}: Antigravity expects a top-level displayName and ignores interface`);
      }
    }
  }
}

async function checkSkillNames() {
  for (const directory of ["plugins", "quarantine"]) {
    for (const path of await findSkills(join(root, directory))) {
      const { name } = readFrontmatter(await readText(path), show(path));
      if (name !== basename(dirname(path))) problems.push(`${show(path)}: name "${name}" does not match its directory`);
    }
  }
}

async function checkCatalog() {
  const { plugins } = await readJson(join(root, ".claude-plugin/marketplace.json"));
  for (const { source } of plugins) {
    const pluginRoot = join(root, source);
    const { skills } = await readJson(join(pluginRoot, ".claude-plugin/plugin.json"));
    const declared = new Set(skills.map((path) => join(pluginRoot, path, "SKILL.md")));
    const present = new Set(await findSkills(join(pluginRoot, "skills")));
    for (const path of declared) if (!present.has(path)) problems.push(`${show(path)}: declared in the manifest but missing`);
    for (const path of present) if (!declared.has(path)) problems.push(`${show(path)}: missing from the plugin manifest`);
  }
}

const anchor = (heading) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, "").replaceAll(" ", "-");
const withoutCode = (text) => text.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").replace(/`[^`\n]*`/g, "");
const anchorsOf = (text) => new Set([...text.matchAll(/^#+ (.+)$/gm)].map((match) => anchor(match[1])));

async function checkLinks() {
  for (const path of await filesMatching(/\.md$/)) {
    if (basename(path).includes("template")) continue;
    for (const [, link] of withoutCode(await readText(path)).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^[a-z]+:/.test(link)) continue;
      const [target, heading] = link.split("#");
      const file = target ? resolve(dirname(path), target) : path;
      if (!existsSync(file)) problems.push(`${show(path)}: broken link ${link}`);
      else if (heading && file.endsWith(".md") && !anchorsOf(await readText(file)).has(heading)) {
        problems.push(`${show(path)}: no heading for ${link}`);
      }
    }
  }
}

const portugueseLetters = /[ãõáàâéêíóôúç]/iu;
const portugueseWords =
  /(?<![\p{L}\p{N}_])(abre|agora|aqui|arruma|coisa|como|confere|conserta|depois|descobre|ela|ele|então|essa|esse|esta|estou|fazer|gente|isso|mesmo|muito|nao|olha|onde|para|pega|pode|porque|pra|preciso|qual|quando|quero|que|resolveu|revisa|sem|também|tambem|tudo|uma?|usar|vamos|voce)(?![\p{L}\p{N}_])/iu;

async function checkLanguage() {
  for (const path of await filesMatching(/\.(md|ya?ml|json|svg|toon)$/)) {
    for (const [index, line] of (await readText(path)).split("\n").entries()) {
      const match = portugueseLetters.exec(line) ?? portugueseWords.exec(line);
      if (match) problems.push(`${show(path)}:${index + 1}: write in English, found "${match[0]}"`);
    }
  }
}

async function checkWorkflowTriggers() {
  const directory = join(root, ".github/workflows");
  for (const name of await readdir(directory)) {
    if (name === "quick-checks.yml" || !/\.ya?ml$/.test(name)) continue;
    if (/^\s*(push|pull_request|pull_request_target|merge_group|schedule):/m.test(await readText(join(directory, name)))) {
      problems.push(`.github/workflows/${name}: only quick-checks.yml runs automatically, use workflow_dispatch`);
    }
  }
}

for (const check of [checkGeneratedFiles, checkSkillNames, checkCatalog, checkLinks, checkLanguage, checkWorkflowTriggers]) await check();

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Skills, manifests, links, language and workflows are consistent.");
