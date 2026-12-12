---
name: env-holds-every-version
description: "`.env` is the only place a runtime or tool version is written, and Renovate scans it."
related:
  - bump-a-version.md
  - configuration.md
---

# `.env` holds every runtime and tool version

`.env` is the only place a runtime or tool version is written.\
Dockerfiles, Compose, CI and deploy workflows read it.\
Renovate scans it in Scan Only mode: it lists the updates on the Mend portal and opens no pull
request.

Its traps:

- Version ARGs in Dockerfiles have no default: a build outside Compose or CI must pass them.
- pnpm has no `packageManager`: install it at `PNPM_VERSION`.
- A digest pin lives in `.env` too, next to its version.

## Why

One source for every version, read by every tool and by Renovate.

- Defaults in Dockerfile ARGs and `packageManager`, kept equal by a check: two sources, and pnpm
  silently follows `packageManager`.
- GitHub repository variables: invisible to Renovate and to `castor ci`.

## Revisit if

- A tool can read its version only from its own manifest, so `.env` would hold a second copy.
