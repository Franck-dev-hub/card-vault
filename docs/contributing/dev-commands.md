---
name: dev-commands
description: "Castor commands for daily work: checks, lint fixes, Composer and database migrations."
related:
  - ../install/installation.md
  - dependency-updates.md
---

# Dev commands

## Tests and lint

```bash
castor ci           # every CI check
castor lint --fix   # auto-fix what can be, then lint
```

## Managing dependencies

```bash
castor backend:composer -- --version   # castor's own flags (-v, -q, -n, -h, --version) go after --
```

## Migrations

```bash
castor backend:migrate        # apply pending migrations
castor backend:migrate-diff   # generate a migration from entity changes
castor reset                  # wipe the dev database and replay every migration
```
