# Agent instructions

Tool-agnostic guidance for any AI agent (Copilot, Cursor, Codex, or a custom agent)
working in this repository.

## What this repo is

A curated catalogue and toolkit that ties together the qa.codes AI-for-QA starter
repositories. It provides a registry (`catalog/repos.json`), a CLI to browse/search/
recommend/clone them, and cross-cutting shared assets (rubrics, reporting templates, a
decision guide).

## Operating rules

1. **Catalogue, don't duplicate.** Reference each starter repo by URL; do not copy its
   content here. Shared assets must be genuinely cross-cutting (rubrics/templates that
   don't belong to a single repo).
2. **Real repos only.** Catalogue entries point at real repositories under
   `github.com/qacodes-dev`; the validator enforces the URL shape.
3. **Deterministic and offline in CI.** The default validation/tests make no network
   calls. `clone` shells out to git only when a user runs it.

## Quality gate

Changes must pass `npm run typecheck`, `npm run validate`, and `npm test`.
