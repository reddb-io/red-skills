#!/usr/bin/env node
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OWNER_URL = "https://github.com/reddb-io";
const REPO_URL = `${OWNER_URL}/red-skills`;
const LICENSE = "Apache-2.0";

const titleCase = (name) =>
  name.split(/[-_\s]+/).filter(Boolean).map((word) => word === "3d" ? "3D" : word[0].toUpperCase() + word.slice(1)).join(" ");

const plainText = (text) =>
  text
    .replace(/[`‘’]/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/\s+/g, " ")
    .trim();

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
const skillGroups = (skills) => [...new Set(skills.map((path) => path.split("/")[2]))];
const skillName = (path) => path.split("/").at(-1);

function marketplace(source) {
  return {
    name: source.name,
    interface: { displayName: "RedSkills" },
    plugins: source.plugins.map((plugin) => ({
      name: plugin.name,
      source: { source: "local", path: plugin.source },
      policy: {
        installation: plugin.name === "dev" ? "INSTALLED_BY_DEFAULT" : "AVAILABLE",
        authentication: "ON_USE",
      },
      dependencies: plugin.dependencies,
      description: plainText(plugin.description),
      category: "Developer Tools",
    })),
  };
}

function hostPlugin(plugin, { hostKeywords, hooks }) {
  const description = plainText(plugin.description);
  return {
    name: plugin.name,
    version: plugin.version,
    description,
    author: { name: "reddb.io", url: OWNER_URL },
    homepage: REPO_URL,
    repository: REPO_URL,
    license: LICENSE,
    dependencies: plugin.dependencies,
    keywords: [...hostKeywords, "skills", "agents", ...(plugin.name === "dev" ? ["github-issues", "tdd"] : [plugin.name])],
    skills: skillGroups(plugin.skills).map((group) => `./skills/${group}/`),
    hooks,
    mcpServers: plugin.mcpServers,
    interface: {
      displayName: `RedSkills ${titleCase(plugin.name)}`,
      shortDescription: description,
      longDescription: description,
      developerName: "reddb.io",
      category: "Developer Tools",
      capabilities: ["Interactive", "Read", "Write", "Shell"],
      websiteURL: REPO_URL,
      defaultPrompt: plugin.skills.slice(0, 4).map((path) => `Use $${skillName(path)} when this workspace needs it.`),
      brandColor: plugin.name === "brain" ? "#2563EB" : "#D92D20",
    },
  };
}

const codexPlugin = (plugin) =>
  hostPlugin(plugin, {
    hostKeywords: ["codex", "claude-code"],
    hooks: plugin.hooks?.replace("claude.hooks.json", "codex.hooks.json"),
  });

function geminiPlugin(plugin) {
  const { interface: ui, ...manifest } = hostPlugin(plugin, { hostKeywords: ["gemini-cli"] });
  return { ...manifest, displayName: ui.displayName };
}

const piPackage = (plugin) => ({
  name: `@reddb-io/red-skills-${plugin.name}`,
  version: plugin.version,
  private: true,
  description: plainText(plugin.description),
  license: LICENSE,
  homepage: REPO_URL,
  repository: { type: "git", url: `${REPO_URL}.git` },
  keywords: ["pi-package", "reddb-io", "red-skills", ...(plugin.dependencies ?? []).map((name) => `dep:${name}`)],
  pi: { skills: skillGroups(plugin.skills).map((group) => `./skills/${group}/*/SKILL.md`) },
});

export function readFrontmatter(source, path) {
  const block = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!block) throw new Error(`${path}: missing frontmatter`);
  const fields = {};
  for (const line of block[1].split(/\r?\n/)) {
    const field = /^([a-z][a-z0-9-]*):\s*(.+)$/.exec(line);
    if (!field) throw new Error(`${path}: write each frontmatter field on one line: ${line}`);
    const [, key, value] = field;
    fields[key] = value.startsWith('"') ? JSON.parse(value) : value.replace(/^'(.*)'$/, "$1").replaceAll("''", "'");
  }
  for (const key of ["name", "description"]) if (!fields[key]) throw new Error(`${path}: missing ${key}`);
  return fields;
}

function codexSkill(fields) {
  const lines = [
    "interface:",
    `  display_name: ${JSON.stringify(titleCase(fields.name))}`,
    `  short_description: ${JSON.stringify(plainText(fields.description))}`,
  ];
  if (fields["disable-model-invocation"] === "true") lines.push("policy:", "  allow_implicit_invocation: false");
  return `${lines.join("\n")}\n`;
}

export async function findSkills(root) {
  const files = await readdir(root, { recursive: true, withFileTypes: true });
  return files
    .filter((file) => file.isFile() && file.name === "SKILL.md")
    .map((file) => join(file.parentPath, file.name))
    .sort();
}

export async function expectedFiles(root) {
  const read = async (path) => JSON.parse(await readFile(join(root, path), "utf8"));
  const source = await read(".claude-plugin/marketplace.json");
  const files = new Map([
    [".agents/plugins/marketplace.json", json(marketplace(source))],
    [".gemini-plugin/marketplace.json", json(marketplace(source))],
  ]);
  for (const { source: directory } of source.plugins) {
    const base = directory.replace("./", "");
    const plugin = await read(`${base}/.claude-plugin/plugin.json`);
    files.set(`${base}/.codex-plugin/plugin.json`, json(codexPlugin(plugin)));
    files.set(`${base}/.gemini-plugin/plugin.json`, json(geminiPlugin(plugin)));
    files.set(`${base}/package.json`, json(piPackage(plugin)));
  }
  for (const directory of ["plugins", "quarantine"]) {
    for (const path of await findSkills(join(root, directory))) {
      const sidecar = relative(root, join(dirname(path), "agents/openai.yaml")).replaceAll("\\", "/");
      files.set(sidecar, codexSkill(readFrontmatter(await readFile(path, "utf8"), relative(root, path))));
    }
  }
  return files;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const files = await expectedFiles(root);
  for (const [path, content] of files) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), content);
  }
  console.log(`Wrote ${files.size} host files.`);
}
