---
status: accepted
---

# Release a tag, not a branch

A version is stabilised on a branch `release/X.Y.Z`, cut from `develop` and merged back into it.\
Each tag `vX.Y.Z-rc.N` on that branch builds one Docker image per service, and preprod runs it.\
The final tag `vX.Y.Z`, put on the commit of the last rc, builds nothing: prod gets the images of
that rc.\
Preprod and prod are places the image runs, not branches.\
Prod therefore runs the very image that was tested in preprod, byte for byte.

## Considered options

- One branch per environment: every version is built twice, so preprod validates an image that
  prod never runs.
- A build on the final tag: prod would run an image that preprod never tested.

## Consequences

- Nothing may point at a `prod` or `preprod` branch: badges, docs and CI triggers use `develop` or
  the tags.
- An image name holds no environment: `<service>:<tag>`.
- A fix found in preprod goes on `release/X.Y.Z` and ships as a new rc.
