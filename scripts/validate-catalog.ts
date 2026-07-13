/**
 * Validates the toolkit catalogue and the presence of shared assets.
 * Zero runtime dependencies — runs offline in CI with `tsx`.
 *
 * Run:  npm run validate
 */

import { readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { loadCatalog, type RepoEntry } from "./catalog.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const CATEGORIES = new Set([
  "agent-skills",
  "prompt-testing",
  "mcp",
  "rag",
  "ai-application-testing",
  "agentic-workflows",
  "toolkit",
]);
const REQUIRED = ["slug", "name", "category", "type", "difficulty", "summary", "repo", "guide"] as const;

export interface Result {
  item: string;
  errors: string[];
}

export function validateCatalog(): Result[] {
  const catalog = loadCatalog();
  const results: Result[] = [];
  const seen = new Set<string>();

  for (const r of catalog.repos) {
    const errors: string[] = [];
    const record = r as unknown as Record<string, unknown>;
    for (const field of REQUIRED) {
      const value = record[field];
      if (typeof value !== "string" || !value) {
        errors.push(`missing string field: ${field}`);
      }
    }
    for (const field of ["gives", "tasks"] as const) {
      if (!Array.isArray(r[field]) || r[field].length === 0) errors.push(`${field} must be a non-empty array`);
    }
    if (r.category && !CATEGORIES.has(r.category)) errors.push(`unknown category: ${r.category}`);
    if (seen.has(r.slug)) errors.push(`duplicate slug: ${r.slug}`);
    seen.add(r.slug);
    const expected = `https://github.com/${catalog.org}/${r.slug}`;
    if (r.repo && r.repo !== expected) errors.push(`repo should be ${expected}`);
    results.push({ item: `catalog:${r.slug || "?"}`, errors });
  }

  // Shared assets must exist so the "toolkit" adds value beyond the catalogue.
  for (const dir of ["rubrics", "templates"]) {
    const full = join(ROOT, dir);
    const count = existsSync(full) ? readdirSync(full).filter((f) => f.endsWith(".md")).length : 0;
    results.push({ item: dir, errors: count > 0 ? [] : [`${dir}/ must contain at least one .md file`] });
  }

  return results;
}

function main(): void {
  const results = validateCatalog();
  let failed = 0;
  for (const { item, errors } of results) {
    if (errors.length === 0) {
      console.log(`✓ ${item}`);
    } else {
      failed++;
      console.log(`✗ ${item}`);
      for (const e of errors) console.log(`    - ${e}`);
    }
  }
  console.log(`\n${results.length - failed}/${results.length} entries valid.`);
  if (failed > 0) process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main();
}
