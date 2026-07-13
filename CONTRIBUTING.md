# Contributing

Thanks for helping improve the qa.codes AI Testing Toolkit.

## Ways to contribute

- Add a repository to `catalog/repos.json` (must be a real repo under `qacodes-dev`)
- Add a shared rubric or reporting template
- Improve the CLI or the decision guide

## Local setup

```bash
npm install
npm run typecheck
npm run validate
npm test
npm run toolkit -- list
```

## Guidelines

- **Catalogue, don't duplicate.** Point at each starter repo by URL; don't copy its
  content. Shared `rubrics/` and `templates/` must be cross-cutting.
- Catalogue entries need all required fields, a valid category, and a
  `https://github.com/qacodes-dev/<slug>` repo URL (the validator checks this).
- Keep the CLI dependency-free and deterministic.

## Quality gate

```bash
npm run typecheck && npm run validate && npm test
```

Open a PR using the template.
