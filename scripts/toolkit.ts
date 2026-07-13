#!/usr/bin/env -S npx tsx
/**
 * qa-toolkit — browse and fetch the qa.codes AI-for-QA starter repositories.
 *
 *   npm run toolkit -- list
 *   npm run toolkit -- search rag
 *   npm run toolkit -- recommend "evaluate a chatbot for hallucination"
 *   npm run toolkit -- show qacodes-rag-for-qa-starter
 *   npm run toolkit -- clone qacodes-rag-for-qa-starter [target-dir]
 */

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { getRepo, loadCatalog, recommend, searchRepos, type RepoEntry } from "./catalog.ts";

function printRow(r: RepoEntry): void {
  console.log(`  ${r.slug}\n      ${r.name} — ${r.category} · ${r.type} · ${r.difficulty}\n      ${r.summary}`);
}

function printList(repos: RepoEntry[]): void {
  if (repos.length === 0) {
    console.log("  (no matches)");
    return;
  }
  repos.forEach(printRow);
}

function main(argv: string[]): number {
  const { org, repos } = loadCatalog();
  const [cmd, ...rest] = argv;

  switch (cmd) {
    case "list":
      console.log(`qa.codes AI Starter Projects (github.com/${org}) — ${repos.length} repos:\n`);
      printList(repos);
      return 0;
    case "search":
      printList(searchRepos(repos, rest.join(" ")));
      return 0;
    case "recommend": {
      const matches = recommend(repos, rest.join(" "));
      console.log(matches.length ? "Recommended for that task:\n" : "No repos matched — try `list`.\n");
      printList(matches);
      return 0;
    }
    case "show": {
      const r = getRepo(repos, rest[0] ?? "");
      if (!r) {
        console.error(`Unknown slug: ${rest[0]}. Try \`list\`.`);
        return 1;
      }
      console.log(
        `${r.name} (${r.slug})\n  category: ${r.category}\n  type:     ${r.type}\n  difficulty: ${r.difficulty}\n  gives:    ${r.gives.join(", ")}\n  repo:     ${r.repo}\n  guide:    ${r.guide}\n\n  ${r.summary}`,
      );
      return 0;
    }
    case "clone": {
      const r = getRepo(repos, rest[0] ?? "");
      if (!r) {
        console.error(`Unknown slug: ${rest[0]}. Try \`list\`.`);
        return 1;
      }
      const args = ["clone", r.repo, ...(rest[1] ? [rest[1]] : [])];
      console.log(`$ git ${args.join(" ")}`);
      const res = spawnSync("git", args, { stdio: "inherit" });
      return res.status ?? 1;
    }
    default:
      console.log(
        'usage: qa-toolkit <list | search <q> | recommend "<task>" | show <slug> | clone <slug> [dir]>',
      );
      return cmd ? 1 : 0;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exit(main(process.argv.slice(2)));
}
