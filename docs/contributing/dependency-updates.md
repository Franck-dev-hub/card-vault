---
name: dependency-updates
description: "Commands that show what a lock file update changes, for the pull request description."
related:
  - dev-commands.md
---

# Dependency updates

Each app has a command that shows what a lock file update changes.\
Paste its output in the changed packages section, at the bottom of the pull request description.\
The API prints Markdown tables, the frontend and ML outputs go in a code block.

## API

The container has no git, so the base lock goes in the gitignored `apps/api/composer.lock.base`.

```sh
git show HEAD:apps/api/composer.lock > apps/api/composer.lock.base
castor backend:composer update
castor backend:composer diff --base composer.lock.base
rm apps/api/composer.lock.base
```

## Frontend

pnpm has no diff command: compare the direct dependencies before and after.

```sh
before=$(castor frontend:pnpm list --depth 0 --lockfile-only)
castor frontend:pnpm update
diff <(echo "$before") <(castor frontend:pnpm list --depth 0 --lockfile-only)
```

## ML

The first command lists the changes, the second writes the lock.

```sh
castor ml:uv lock --upgrade --dry-run
castor ml:uv lock --upgrade
```
