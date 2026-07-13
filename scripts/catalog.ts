/** Load and query the toolkit catalogue of qa.codes AI-for-QA repositories. */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface RepoEntry {
  slug: string;
  name: string;
  category: string;
  type: string;
  difficulty: string;
  summary: string;
  gives: string[];
  tasks: string[];
  repo: string;
  guide: string;
}

export interface Catalog {
  org: string;
  repos: RepoEntry[];
}

const CATALOG_PATH = join(dirname(fileURLToPath(import.meta.url)), "..", "catalog", "repos.json");

export function loadCatalog(path: string = CATALOG_PATH): Catalog {
  return JSON.parse(readFileSync(path, "utf8")) as Catalog;
}

function haystack(r: RepoEntry): string {
  return [r.name, r.slug, r.category, r.type, r.summary, ...r.gives, ...r.tasks].join(" ").toLowerCase();
}

/** Substring search across name, category, summary, gives and tasks. */
export function searchRepos(repos: RepoEntry[], query: string): RepoEntry[] {
  const q = query.toLowerCase().trim();
  if (!q) return repos;
  return repos.filter((r) => haystack(r).includes(q));
}

/** Rank repos by how many task words they match. */
export function recommend(repos: RepoEntry[], taskText: string): RepoEntry[] {
  const words = taskText.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  return repos
    .map((r) => {
      const hay = haystack(r);
      const score = words.reduce((s, w) => s + (hay.includes(w) ? 1 : 0), 0);
      return { r, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.r);
}

export function getRepo(repos: RepoEntry[], slug: string): RepoEntry | undefined {
  return repos.find((r) => r.slug === slug);
}
