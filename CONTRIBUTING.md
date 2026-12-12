# Contributing

Thanks for helping out.

## Getting started

1. Run the dev stack: [installation](docs/install/installation.md).
2. Read the [architecture index](docs/architecture/index.md) before touching code.

The [glossary](CONTEXT.md) sets the words to use.\
The [docs index](docs/index.md) leads to every note, decisions included: each says when to revisit
it.

## Branches and commits

Branch from `develop`, open your pull request against `develop`, and name the
branch after its issue: `fix/61-my-own-fix`.

A version is stabilised on `release/X.Y.Z`, cut from `develop` and merged back into it.\
Its tags ship it, see [release flow](docs/deployment/release-flow.md).

Commit messages look like this:

```
[Fix] #61 Close the public /ml route on every proxy
```

- Types: `Feature`, `Chore`, `Fix`, `Hotfix`, `Refactor`, `Doc`, `Test`,
  `Style`, `Release`.
- Start with a verb, stay under 70 characters, and say what changed rather than
  how.
- Skip the issue ID only for untracked work, like quick maintenance or spikes.

## Language

- Issues are in French or in English
- Code, docs and commits are in English
- No em dashes

## Code

- Comments explain why, and only when the code can't.\
  Most code needs none.
- No `var_dump()`, `dd()` or `dump()`.
- Each app has its own layout rules:
  [backend](docs/architecture/backend/backend-structure.md),
  [frontend](docs/architecture/frontend/frontend-structure.md),
  [ML](docs/architecture/ml/ml-stack.md).

## Before opening a pull request

- `castor ci` passes.\
  GitHub Actions runs the same checks.
- A new check goes in a Castor task first, then in the CI workflow as a call to that task.
- If you added or changed an endpoint, module or component, update its architecture note in the
  same pull request (see the [docs index](docs/index.md)).
- No secret in the diff: local secrets live in the gitignored `.env.local`.
- The pull request template is in English, add `?template=fr.md` to the compare URL for French.

## Issues and security

Bugs and feature requests go in
[GitHub issues](https://github.com/Franck-dev-hub/card-vault/issues).\
For a security issue, don't open a public issue: follow the
[security policy](SECURITY.md).
