---
name: release-flow
description: "A version ships by tags: an rc tag builds the images once, the final tag sends them to prod."
related:
  - release-a-version.md
  - roll-back.md
  - server-install.md
---

# Release a tag, not a branch

A version is stabilised on a branch `release/X.Y.Z`, cut from `develop` and merged back into it.\
Each tag `vX.Y.Z-rc.N` on that branch runs the whole CI on its commit, E2E included.\
Only a green CI builds one Docker image per service, and preprod runs it.\
The final tag `vX.Y.Z`, put on the commit of the last rc, builds nothing: prod gets the images of
that rc.\
A fix found in preprod goes on `release/X.Y.Z` and ships as a new rc.

Preprod and prod are places the image runs, not branches.\
Badges, docs and CI triggers use `develop` or the tags.\
An image name holds the project and no environment: `card-vault/<service>:<tag>`.

The servers pull their releases: nothing in GitHub can reach them.

```
tag vX.Y.Z-rc.N on release/X.Y.Z --> CI + E2E --> Build and Push to GHCR --> <service>:preprod
tag vX.Y.Z on the last rc commit --> Release to prod, no build --> <service>:prod
                                                                        |
              each server, every 5 minutes: did the digest of api:<env> change?
                                                                        |
          pg_dump, git checkout, compose pull, up -d, /health, Telegram
```

## Why

Prod runs the very image that was tested in preprod, byte for byte.

- One branch per environment: every version is built twice, so preprod validates an image that
  prod never runs.
- A build on the final tag: prod would run an image that preprod never tested.
- A CI on pull requests only: the tagged commit, the one that ships, would never be tested.

## Revisit if

- An environment needs a value baked into the image at build time, so one image cannot serve both.
- Preprod stops being a step before prod: a single tag that builds and ships is then simpler.
