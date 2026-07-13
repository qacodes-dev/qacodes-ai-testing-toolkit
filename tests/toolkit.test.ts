import { test } from "node:test";
import assert from "node:assert/strict";

import { loadCatalog, searchRepos, recommend, getRepo } from "../scripts/catalog.ts";
import { validateCatalog } from "../scripts/validate-catalog.ts";

test("the catalogue loads every repository", () => {
  const { repos } = loadCatalog();
  assert.ok(repos.length >= 9, `expected >= 9 repos, got ${repos.length}`);
});

test("search finds repositories by keyword", () => {
  const { repos } = loadCatalog();
  const rag = searchRepos(repos, "rag").map((r) => r.slug);
  assert.ok(rag.includes("qacodes-rag-for-qa-starter"));
  assert.ok(rag.includes("qacodes-rag-evaluation-suite"));
});

test("recommend ranks the most relevant repo first", () => {
  const { repos } = loadCatalog();
  const matches = recommend(repos, "evaluate a chatbot for hallucination and safety");
  assert.ok(matches.length > 0);
  assert.equal(matches[0].slug, "qacodes-llm-chatbot-testing");
});

test("getRepo resolves a slug", () => {
  const { repos } = loadCatalog();
  assert.equal(getRepo(repos, "qacodes-mcp-qa-starter")?.category, "mcp");
  assert.equal(getRepo(repos, "nope"), undefined);
});

test("the catalogue and shared assets validate", () => {
  const failures = validateCatalog().filter((r) => r.errors.length > 0);
  assert.deepEqual(
    failures,
    [],
    `invalid entries:\n${failures.map((f) => `${f.item}: ${f.errors.join("; ")}`).join("\n")}`,
  );
});
