# Security policy

## What ships here

A catalogue of repositories, a CLI, and shared rubrics/templates. It ships **no
credentials, no production URLs, and no customer data**. The default validation and tests
make **no network calls**; the CLI's `clone` command shells out to `git` only when you
run it.

## Safe-use guidance

- The catalogue links to public repositories under `github.com/qacodes-dev`. Review any
  repo before running it, and follow each repo's own `SECURITY.md`.
- The individual starter repositories handle their own secrets via their `.env.example`.
  Never commit real tokens anywhere.

## Reporting a vulnerability

Open a private security advisory on the repository (GitHub → Security → Report a
vulnerability) rather than a public issue.
