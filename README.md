# qacodes-ai-testing-toolkit

[![Validate](https://github.com/qacodes-dev/qacodes-ai-testing-toolkit/actions/workflows/validate.yml/badge.svg)](https://github.com/qacodes-dev/qacodes-ai-testing-toolkit/actions/workflows/validate.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)
![Runtime: Node 20+](https://img.shields.io/badge/node-20%2B-brightgreen)
![Difficulty: Advanced](https://img.shields.io/badge/difficulty-advanced-red)
[![qa.codes guide](https://img.shields.io/badge/qa.codes-AI%20Starter%20Projects-7C3AED)](https://qa.codes/ai/starter-projects)

> The combined **AI Testing Toolkit** — a curated catalogue of the qa.codes AI-for-QA
> starter repositories, a CLI to browse / search / recommend / clone them, and shared
> cross-cutting assets (evaluation rubrics, reporting templates, a decision guide).

Part of the [qa.codes AI Starter Projects](https://qa.codes/ai/starter-projects).

## 1. What this repository demonstrates

- A single **entry point** to the nine focused AI-for-QA starter repos.
- Matching a QA task to the right starter with a **recommender**.
- **Cross-cutting assets** — rubrics and templates — that tie the tools' outputs together.

> **Catalogue, not a copy.** To avoid stale, duplicated content, this toolkit *links*
> to each repo rather than re-hosting it. Only genuinely shared assets live here.

## 2. Who it is for

- Experienced QA engineers and teams wanting one place to find and combine the tools.
- Anyone deciding **which** starter to use for a given task.

## 3. Architecture

```text
catalog/repos.json   # registry of the 9 starter repos (real URLs)
scripts/toolkit.ts   # CLI: list / search / recommend / show / clone
scripts/validate-*   # validates the catalogue + shared assets
rubrics/ templates/  # cross-cutting evaluation rubrics + reporting templates
docs/decision-guide  # which tool for which task
```

## 4. Prerequisites

- Node.js 20+ (only to run the CLI/validator — the assets are plain data/Markdown).
- `git` (only for the `clone` command).

## 5. Five-minute quick start

```bash
git clone https://github.com/qacodes-dev/qacodes-ai-testing-toolkit.git
cd qacodes-ai-testing-toolkit
npm install
npm run toolkit -- list
npm run toolkit -- recommend "evaluate a chatbot for hallucination"
npm run toolkit -- clone qacodes-rag-for-qa-starter
```

## 6. Configuration

None. The catalogue is plain data; the CLI reads it and shells out to `git` for `clone`.
Each starter repo manages its own secrets via its `.env.example`.

## 7. Example workflow

1. `npm run toolkit -- recommend "assess release risk"` → suggests the release-risk agent.
2. `npm run toolkit -- show qacodes-ai-release-risk-agent` → details + links.
3. `npm run toolkit -- clone qacodes-ai-release-risk-agent` → fetch it.
4. Use the shared [`rubrics/`](rubrics) and [`templates/`](templates) to review and
   report the results.

## 8. Expected output

`npm run toolkit -- list` prints all nine repos with category, type, difficulty and a
one-line summary; `recommend` ranks the best matches for your task.

## 9. Running tests

```bash
npm run typecheck    # TypeScript check of the CLI/validator
npm run validate     # validate the catalogue + shared assets
npm test             # unit tests for the catalogue, search and recommender
```

## 10. Evaluation approach

`scripts/validate-catalog.ts` enforces that every entry has the required fields, a valid
category, a unique slug, and a `https://github.com/qacodes-dev/<slug>` URL, and that the
shared `rubrics/` and `templates/` are present. Tests cover loading, search, and the
recommender.

## 11. Security and privacy

- No credentials or customer data; the default validation/tests make no network calls.
- The catalogue links to public repos — review each before running it, and follow its own
  `SECURITY.md`. See [`SECURITY.md`](SECURITY.md).

## 12. Known limitations

- The toolkit curates and links; it does not bundle the repos' code (by design).
- Keep the catalogue in sync as repos evolve — the validator guards the shape, not freshness.

## 13. Extending the project

- Add a repo to `catalog/repos.json` (real `qacodes-dev` URL).
- Add a shared rubric or reporting template.
- Extend the CLI (e.g. filter by category or difficulty).

## 14. Related qa.codes guides

- [AI Starter Projects](https://qa.codes/ai/starter-projects)
- [AI Foundations](https://qa.codes/ai/foundations)
- [MCP Servers for QA](https://qa.codes/ai/mcp-servers)
- [RAG for QA](https://qa.codes/ai/rag-for-qa)

## 15. Troubleshooting

| Symptom | Fix |
|---|---|
| `validate` fails "repo should be https://github.com/qacodes-dev/<slug>" | The catalogue `repo` URL must match the org + slug. |
| `validate` fails "rubrics/ must contain at least one .md" | Add the shared asset back. |
| `clone` fails | Ensure `git` is installed and the repo is public/accessible. |
| CLI can't run `.ts` | Use Node 20.6+ (`tsx` runs the TypeScript CLI). |

---

MIT licensed. Maintained as part of [qa.codes](https://qa.codes). Last verified: 2026-07-13.
