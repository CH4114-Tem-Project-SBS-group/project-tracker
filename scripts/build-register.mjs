#!/usr/bin/env node
/**
 * Generate src/data/projects.ts from the canonical register,
 * src/data/register.json.
 *
 * The register is the single source of truth for every project in the group.
 * Edit register.json, run `npm run build:register`, and the typed module the
 * site imports is rewritten. Do not hand-edit projects.ts — it is overwritten.
 *
 *   npm run build:register
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const REGISTER = resolve(ROOT, "src/data/register.json");
const OUT = resolve(ROOT, "src/data/projects.ts");

const ORG = "CH4114-Tem-Project-SBS-group";
const TRACKER_REPO = `https://github.com/${ORG}/project-tracker`;

const INTERFACE = `export interface AnalysisRow {
  param: string;
  investigation: string;
}

export interface Project {
  roll: string;
  slug: string;
  title: string;
  short: string;
  leadIn: string;
  action: string;
  domain: string;
  accent: string;
  accent2: string;
  tagline: string;
  description: string;
  overview: string;
  objectives: string[];
  analysis: AnalysisRow[];
  simulation: string[];
  software: string[];
  challengeTitle: string;
  challenge: string;
  problemStatement: string;
  topics: string[];
  repo: string;
}`;

const REQUIRED = [
  "roll", "slug", "title", "short", "leadIn", "action", "domain", "accent", "accent2",
  "tagline", "description", "overview", "objectives", "analysis", "simulation", "software",
  "challengeTitle", "challenge", "problemStatement", "topics", "repo",
];

const q = (s) => JSON.stringify(s);
const list = (items) => `[${items.map(q).join(", ")}]`;
const rows = (items) =>
  `[${items.map((r) => `{ param: ${q(r.param)}, investigation: ${q(r.investigation)} }`).join(", ")}]`;

function validate(projects) {
  const slugs = new Set();
  const rolls = new Set();
  for (const p of projects) {
    const missing = REQUIRED.filter((k) => p[k] === undefined || p[k] === null || p[k] === "");
    if (missing.length) throw new Error(`${p.roll ?? "<no roll>"}: missing ${missing.join(", ")}`);
    if (slugs.has(p.slug)) throw new Error(`duplicate slug: ${p.slug}`);
    if (rolls.has(p.roll)) throw new Error(`duplicate roll: ${p.roll}`);
    slugs.add(p.slug);
    rolls.add(p.roll);
    for (const key of ["objectives", "simulation", "software", "topics"]) {
      if (!Array.isArray(p[key]) || !p[key].length) throw new Error(`${p.roll}: ${key} must be a non-empty array`);
    }
    if (!Array.isArray(p.analysis) || !p.analysis.length) throw new Error(`${p.roll}: analysis must be a non-empty array`);
    for (const r of p.analysis) {
      if (!r.param || !r.investigation) throw new Error(`${p.roll}: analysis row needs param and investigation`);
    }
  }
}

function main() {
  const projects = JSON.parse(readFileSync(REGISTER, "utf8"));
  validate(projects);

  const body = projects
    .map((p) =>
      [
        "  {",
        `    roll: ${q(p.roll)},`,
        `    slug: ${q(p.slug)},`,
        `    title: ${q(p.title)},`,
        `    short: ${q(p.short)},`,
        `    leadIn: ${q(p.leadIn)},`,
        `    action: ${q(p.action)},`,
        `    domain: ${q(p.domain)},`,
        `    accent: ${q(p.accent)},`,
        `    accent2: ${q(p.accent2)},`,
        `    tagline: ${q(p.tagline)},`,
        `    description: ${q(p.description)},`,
        `    overview: ${q(p.overview)},`,
        `    objectives: ${list(p.objectives)},`,
        `    analysis: ${rows(p.analysis)},`,
        `    simulation: ${list(p.simulation)},`,
        `    software: ${list(p.software)},`,
        `    challengeTitle: ${q(p.challengeTitle)},`,
        `    challenge: ${q(p.challenge)},`,
        `    problemStatement: ${q(p.problemStatement)},`,
        `    topics: ${list(p.topics)},`,
        `    repo: ${q(p.repo)},`,
        "  },",
      ].join("\n")
    )
    .join("\n");

  const out = `// AUTO-GENERATED from src/data/register.json by scripts/build-register.mjs.
// Run \`npm run build:register\` after editing the register; do not edit by hand.

${INTERFACE}

export const ORG = ${q(ORG)};
export const TRACKER_REPO = ${q(TRACKER_REPO)};

export const projects: Project[] = [
${body}
];
`;

  writeFileSync(OUT, out, "utf8");
  console.log(`Wrote ${OUT} — ${projects.length} projects`);
}

main();
